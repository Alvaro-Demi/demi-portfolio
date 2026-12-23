import { Component } from '@angular/core';
import { About } from '../../components/home/about/about';
import { Backdrop } from '../../components/home/backdrop/backdrop';
import { Contact } from '../../components/home/contact/contact';
import { FilmStrip } from '../../components/home/film-strip/film-strip';
import { Hero } from '../../components/home/hero/hero';
import { NextSection } from '../../components/home/next-section/next-section';
import { PhotoStory } from '../../components/home/photo-story/photo-story';
import { Portraits } from '../../components/home/portraits/portraits';
import { SelectedWork } from '../../components/home/selected-work/selected-work';
import { SocialMedia } from '../../components/home/social-media/social-media';
import {
  ABOUT_PHOTO,
  CONTACT_EMAIL,
  HERO_PHOTO,
  INTERLUDE_SEQUENCE,
  PHOTO_STORIES,
  PORTRAITS,
  PORTRAITS_INTRO,
  SERVICES,
  SOCIAL_REELS,
  VIDEOCLIPS,
} from '../../data/home.data';
import { YOUTUBE_VIEWS } from '../../data/youtube-views';
import { WorkEntry } from '../../models/photo';
import { parseYoutubeUrl, resolveCoverSrc } from '../../shared/youtube';

/** Portada que se ve si un videoclip pide la de YouTube pero su enlace no es un vídeo válido. */
const MISSING_COVER = 'images/placeholders/foto-01.svg';

/**
 * Completa cada videoclip: la portada de YouTube (si `photo.src` es 'youtube') y sus
 * visualizaciones en YouTube, si se conocen.
 */
const withYoutube = (entries: readonly WorkEntry[]): readonly WorkEntry[] =>
  entries.map((entry) => {
    const id = parseYoutubeUrl(entry.youtubeUrl)?.id;
    const views = id ? YOUTUBE_VIEWS[id] : undefined;
    const src = resolveCoverSrc(entry.photo.src, entry.youtubeUrl) ?? MISSING_COVER;
    return {
      ...entry,
      photo: src === entry.photo.src ? entry.photo : { ...entry.photo, src },
      ...(views === undefined ? {} : { views }),
    };
  });

/** Página contenedora: reúne los datos y se los pasa a cada sección. */
@Component({
  selector: 'app-home',
  imports: [
    Backdrop,
    Hero,
    SelectedWork,
    SocialMedia,
    FilmStrip,
    PhotoStory,
    Portraits,
    About,
    Contact,
    NextSection,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly heroPhoto = HERO_PHOTO;
  protected readonly videoclips = withYoutube(VIDEOCLIPS);
  protected readonly socialReels = SOCIAL_REELS;
  protected readonly backstageFrames = INTERLUDE_SEQUENCE;
  protected readonly stories = PHOTO_STORIES;
  protected readonly portraits = PORTRAITS;
  protected readonly portraitsIntro = PORTRAITS_INTRO;
  protected readonly aboutPhoto = ABOUT_PHOTO;
  protected readonly contactEmail = CONTACT_EMAIL;
  protected readonly services = SERVICES;
}
