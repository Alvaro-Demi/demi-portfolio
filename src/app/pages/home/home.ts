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
import { parseYoutubeUrl } from '../../shared/youtube';

/** Añade a cada videoclip sus visualizaciones en YouTube, si se conocen. */
const withViews = (entries: readonly WorkEntry[]): readonly WorkEntry[] =>
  entries.map((entry) => {
    const id = parseYoutubeUrl(entry.youtubeUrl)?.id;
    const views = id ? YOUTUBE_VIEWS[id] : undefined;
    return views === undefined ? entry : { ...entry, views };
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
  protected readonly videoclips = withViews(VIDEOCLIPS);
  protected readonly socialReels = SOCIAL_REELS;
  protected readonly backstageFrames = INTERLUDE_SEQUENCE;
  protected readonly stories = PHOTO_STORIES;
  protected readonly portraits = PORTRAITS;
  protected readonly portraitsIntro = PORTRAITS_INTRO;
  protected readonly aboutPhoto = ABOUT_PHOTO;
  protected readonly contactEmail = CONTACT_EMAIL;
  protected readonly services = SERVICES;
}
