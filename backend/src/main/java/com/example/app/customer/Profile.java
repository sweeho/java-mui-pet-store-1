package com.example.app.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "profile")
public class Profile {

  @Id
  @Column(name = "profile_id", length = 40)
  private String profileId;

  @Column(name = "preferred_language", nullable = false, length = 10)
  private String preferredLanguage;

  @Column(name = "favorite_category", length = 10)
  private String favoriteCategory;

  @Column(name = "my_list_preference", nullable = false)
  private boolean myListPreference;

  @Column(name = "banner_preference", nullable = false)
  private boolean bannerPreference;

  protected Profile() {}

  public Profile(String profileId, String preferredLanguage, String favoriteCategory, boolean myListPreference, boolean bannerPreference) {
    this.profileId = profileId;
    this.preferredLanguage = preferredLanguage;
    this.favoriteCategory = favoriteCategory;
    this.myListPreference = myListPreference;
    this.bannerPreference = bannerPreference;
  }

  public String getProfileId() {
    return profileId;
  }

  public String getPreferredLanguage() {
    return preferredLanguage;
  }

  public String getFavoriteCategory() {
    return favoriteCategory;
  }

  public boolean isMyListPreference() {
    return myListPreference;
  }

  public boolean isBannerPreference() {
    return bannerPreference;
  }
}
