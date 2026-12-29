// ═══════════════════════════════════════════════════════════════
// I18N.JS — Système de traduction pour AFYA
// 5 langues : EN, FR, ES, IT, DE
// ✅ Persistance entre pages via localStorage
// ✅ Synchronisation avec le système interne setLang() de chaque page
// ═══════════════════════════════════════════════════════════════

(function() {
  'use strict';

  // ═══════════════════════════════════════════════════════════
  // 1) DICTIONNAIRE DE TRADUCTIONS
  // ═══════════════════════════════════════════════════════════
  
  const TRANSLATIONS = {
    // NAVIGATION
    'Plan': { fr: 'Planifier', es: 'Planificar', it: 'Pianifica', de: 'Planen' },
    'Activities': { fr: 'Activités', es: 'Actividades', it: 'Attività', de: 'Aktivitäten' },
    'Restaurants': { fr: 'Restaurants', es: 'Restaurantes', it: 'Ristoranti', de: 'Restaurants' },
    'Reviews': { fr: 'Avis', es: 'Reseñas', it: 'Recensioni', de: 'Bewertungen' },
    'Features': { fr: 'Fonctionnalités', es: 'Funciones', it: 'Funzionalità', de: 'Funktionen' },
    'Sign In': { fr: 'Connexion', es: 'Iniciar sesión', it: 'Accedi', de: 'Anmelden' },
    'Sign Up': { fr: 'Inscription', es: 'Registrarse', it: 'Registrati', de: 'Registrieren' },
    'Sign Out': { fr: 'Déconnexion', es: 'Cerrar sesión', it: 'Esci', de: 'Abmelden' },
    'My Space': { fr: 'Mon espace', es: 'Mi espacio', it: 'Il mio spazio', de: 'Mein Bereich' },
    'Settings': { fr: 'Paramètres', es: 'Ajustes', it: 'Impostazioni', de: 'Einstellungen' },
    'Admin Panel': { fr: 'Panneau admin', es: 'Panel admin', it: 'Pannello admin', de: 'Admin-Panel' },
    'Contact': { fr: 'Contact', es: 'Contacto', it: 'Contatto', de: 'Kontakt' },
    'Back to home': { fr: 'Retour à l\'accueil', es: 'Volver al inicio', it: 'Torna alla home', de: 'Zurück zur Startseite' },
    'Back to restaurants': { fr: 'Retour aux restaurants', es: 'Volver a restaurantes', it: 'Torna ai ristoranti', de: 'Zurück zu Restaurants' },
    'Back to activities': { fr: 'Retour aux activités', es: 'Volver a actividades', it: 'Torna alle attività', de: 'Zurück zu Aktivitäten' },
    'Back to my space': { fr: 'Retour à mon espace', es: 'Volver a mi espacio', it: 'Torna al mio spazio', de: 'Zurück zu meinem Bereich' },
    'Mark all read': { fr: 'Tout marquer comme lu', es: 'Marcar todo como leído', it: 'Segna tutto come letto', de: 'Alle als gelesen markieren' },
    'Loading...': { fr: 'Chargement...', es: 'Cargando...', it: 'Caricamento...', de: 'Wird geladen...' },
    'No notifications yet': { fr: 'Pas encore de notifications', es: 'Aún no hay notificaciones', it: 'Nessuna notifica ancora', de: 'Noch keine Benachrichtigungen' },
    'Done!': { fr: 'Terminé !', es: '¡Listo!', it: 'Fatto!', de: 'Fertig!' },

    // HERO
    'Now with AI-powered planning': { fr: 'Maintenant avec planification IA', es: 'Ahora con planificación con IA', it: 'Ora con pianificazione AI', de: 'Jetzt mit KI-gestützter Planung' },
    'Your entire schedule': { fr: 'Ton programme complet', es: 'Toda tu agenda', it: 'Tutta la tua agenda', de: 'Dein gesamter Zeitplan' },
    'all in one place !': { fr: 'réuni en un seul endroit !', es: '¡en un solo lugar!', it: 'tutto in un posto!', de: 'alles an einem Ort!' },
    'Plan My Day': { fr: 'Planifier ma journée', es: 'Planificar mi día', it: 'Pianifica la mia giornata', de: 'Meinen Tag planen' },
    'Browse Activities': { fr: 'Voir les activités', es: 'Ver actividades', it: 'Esplora attività', de: 'Aktivitäten durchsuchen' },

    // TRUST BAR
    'Average rating': { fr: 'Note moyenne', es: 'Valoración media', it: 'Valutazione media', de: 'Durchschnittsbewertung' },
    'Verified reviews': { fr: 'Avis vérifiés', es: 'Reseñas verificadas', it: 'Recensioni verificate', de: 'Verifizierte Bewertungen' },
    'Would recommend': { fr: 'Recommanderaient', es: 'Recomendarían', it: 'Lo consiglierebbero', de: 'Würden empfehlen' },
    'Cities covered': { fr: 'Villes couvertes', es: 'Ciudades cubiertas', it: 'Città coperte', de: 'Abgedeckte Städte' },
    'Excellent': { fr: 'Excellent', es: 'Excelente', it: 'Eccellente', de: 'Ausgezeichnet' },

    // PLANNER
    'AI Day Planner': { fr: 'Planificateur IA', es: 'Planificador IA', it: 'Pianificatore AI', de: 'KI-Tagesplaner' },
    'Day Planner': { fr: 'Planificateur', es: 'Planificador', it: 'Pianificatore', de: 'Tagesplaner' },
    'Powered by AFYA AI': { fr: 'Propulsé par AFYA IA', es: 'Impulsado por AFYA IA', it: 'Alimentato da AFYA AI', de: 'Angetrieben von AFYA AI' },
    'schedule': { fr: 'planning idéal', es: 'horario perfecto', it: 'programma perfetto', de: 'Zeitplan' },
    '📅 Single Day': { fr: '📅 Jour unique', es: '📅 Un día', it: '📅 Singolo giorno', de: '📅 Einzeltag' },
    '🗺️ Multi-Day Trip': { fr: '🗺️ Multi-jours', es: '🗺️ Viaje de varios días', it: '🗺️ Viaggio di più giorni', de: '🗺️ Mehrtägige Reise' },
    'Who are you going with?': { fr: 'Avec qui partez-vous ?', es: '¿Con quién vas?', it: 'Con chi vai?', de: 'Mit wem reist du?' },
    'Friends': { fr: 'Amis', es: 'Amigos', it: 'Amici', de: 'Freunde' },
    'Partner': { fr: 'Partenaire', es: 'Pareja', it: 'Partner', de: 'Partner' },
    'Family': { fr: 'Famille', es: 'Familia', it: 'Famiglia', de: 'Familie' },
    'Business': { fr: 'Affaires', es: 'Negocios', it: 'Lavoro', de: 'Geschäftlich' },
    'Solo': { fr: 'Solo', es: 'Solo', it: 'Da solo', de: 'Allein' },
    'Date & Time': { fr: 'Date et heure', es: 'Fecha y hora', it: 'Data e ora', de: 'Datum & Uhrzeit' },
    'Start Date': { fr: 'Début', es: 'Fecha de inicio', it: 'Data di inizio', de: 'Startdatum' },
    'End Date': { fr: 'Fin', es: 'Fecha de fin', it: 'Data di fine', de: 'Enddatum' },
    'Duration': { fr: 'Durée', es: 'Duración', it: 'Durata', de: 'Dauer' },
    'Leave Home At': { fr: 'Départ', es: 'Salir a las', it: 'Partenza', de: 'Aufbruch um' },
    'Return By': { fr: 'Retour', es: 'Volver a las', it: 'Ritorno', de: 'Rückkehr bis' },
    'Preferences': { fr: 'Préférences', es: 'Preferencias', it: 'Preferenze', de: 'Präferenzen' },
    'City': { fr: 'Ville', es: 'Ciudad', it: 'Città', de: 'Stadt' },
    'Radius': { fr: 'Rayon', es: 'Radio', it: 'Raggio', de: 'Radius' },
    'Pace': { fr: 'Rythme', es: 'Ritmo', it: 'Ritmo', de: 'Tempo' },
    'Number of people': { fr: 'Nombre de personnes', es: 'Número de personas', it: 'Numero di persone', de: 'Anzahl Personen' },
    'Budget': { fr: 'Budget', es: 'Presupuesto', it: 'Budget', de: 'Budget' },
    'Minimum': { fr: 'Minimum', es: 'Mínimo', it: 'Minimo', de: 'Minimum' },
    'Maximum': { fr: 'Maximum', es: 'Máximo', it: 'Massimo', de: 'Maximum' },
    'What activities?': { fr: 'Quelles activités ?', es: '¿Qué actividades?', it: 'Quali attività?', de: 'Welche Aktivitäten?' },
    'Hotel Preferences': { fr: 'Hôtel', es: 'Preferencias de hotel', it: 'Preferenze hotel', de: 'Hotelpräferenzen' },
    'Category': { fr: 'Catégorie', es: 'Categoría', it: 'Categoria', de: 'Kategorie' },
    'Mid-range': { fr: 'Milieu de gamme', es: 'Gama media', it: 'Fascia media', de: 'Mittelklasse' },
    'Luxury': { fr: 'Luxe', es: 'Lujo', it: 'Lusso', de: 'Luxus' },
    'Boutique': { fr: 'Boutique', es: 'Boutique', it: 'Boutique', de: 'Boutique' },
    'Apartment': { fr: 'Appartement', es: 'Apartamento', it: 'Appartamento', de: 'Apartment' },
    'Location': { fr: 'Emplacement', es: 'Ubicación', it: 'Posizione', de: 'Lage' },
    'City centre': { fr: 'Centre-ville', es: 'Centro de la ciudad', it: 'Centro città', de: 'Stadtzentrum' },
    'Near attractions': { fr: 'Près des attractions', es: 'Cerca de atracciones', it: 'Vicino alle attrazioni', de: 'In der Nähe von Attraktionen' },
    'Quiet area': { fr: 'Zone calme', es: 'Zona tranquila', it: 'Zona tranquilla', de: 'Ruhige Gegend' },
    'Generate My Schedule': { fr: 'Générer mon planning', es: 'Generar mi horario', it: 'Genera il mio programma', de: 'Meinen Zeitplan generieren' },
    'Add All to Calendar': { fr: 'Tout ajouter à l\'agenda', es: 'Añadir todo al calendario', it: 'Aggiungi tutto al calendario', de: 'Alle zum Kalender hinzufügen' },
    'AFYA AI — Your Trip Summary': { fr: 'AFYA IA — Résumé du séjour', es: 'AFYA IA — Resumen de tu viaje', it: 'AFYA AI — Riepilogo del tuo viaggio', de: 'AFYA AI — Deine Reisezusammenfassung' },
    'per night': { fr: 'par nuit', es: 'por noche', it: 'a notte', de: 'pro Nacht' },
    'Tonight': { fr: 'Ce soir', es: 'Esta noche', it: 'Stasera', de: 'Heute Abend' },

    // PLANNER — Dropdown Radius
    '1 km — Walking only': { fr: '1 km — À pied uniquement', es: '1 km — Solo a pie', it: '1 km — Solo a piedi', de: '1 km — Nur zu Fuß' },
    '5 km — Neighbourhood': { fr: '5 km — Quartier', es: '5 km — Vecindario', it: '5 km — Quartiere', de: '5 km — Nachbarschaft' },
    '15 km — City wide': { fr: '15 km — Ville entière', es: '15 km — Toda la ciudad', it: '15 km — Tutta la città', de: '15 km — Stadtweit' },
    '30 km — Greater area': { fr: '30 km — Région étendue', es: '30 km — Área extendida', it: '30 km — Area estesa', de: '30 km — Großraum' },
    '50 km — Day trip': { fr: '50 km — Excursion', es: '50 km — Excursión de un día', it: '50 km — Gita giornaliera', de: '50 km — Tagesausflug' },

    // PLANNER — Dropdown Pace
    'Relaxed — 2-3 acts': { fr: 'Détendu — 2-3 activités', es: 'Relajado — 2-3 actividades', it: 'Rilassato — 2-3 attività', de: 'Entspannt — 2-3 Aktivitäten' },
    'Balanced — 5-6 acts': { fr: 'Équilibré — 5-6 activités', es: 'Equilibrado — 5-6 actividades', it: 'Equilibrato — 5-6 attività', de: 'Ausgewogen — 5-6 Aktivitäten' },
    'Packed — 8+ acts': { fr: 'Chargé — 8+ activités', es: 'Cargado — 8+ actividades', it: 'Intenso — 8+ attività', de: 'Voll — 8+ Aktivitäten' },

    // PLANNER — Boutons activités
    'Food': { fr: 'Cuisine', es: 'Comida', it: 'Cibo', de: 'Essen' },
    'Outdoors': { fr: 'Plein air', es: 'Aire libre', it: 'All\'aperto', de: 'Draußen' },
    'Culture': { fr: 'Culture', es: 'Cultura', it: 'Cultura', de: 'Kultur' },
    'Sports': { fr: 'Sports', es: 'Deportes', it: 'Sport', de: 'Sport' },
    'Sightseeing': { fr: 'Tourisme', es: 'Turismo', it: 'Visite turistiche', de: 'Sehenswürdigkeiten' },
    'Nightlife': { fr: 'Vie nocturne', es: 'Vida nocturna', it: 'Vita notturna', de: 'Nachtleben' },
    'Wellness': { fr: 'Bien-être', es: 'Bienestar', it: 'Benessere', de: 'Wellness' },
    'Shopping': { fr: 'Shopping', es: 'Compras', it: 'Shopping', de: 'Einkaufen' },
    'Shows': { fr: 'Spectacles', es: 'Espectáculos', it: 'Spettacoli', de: 'Shows' },
    'All': { fr: 'Tout', es: 'Todo', it: 'Tutto', de: 'Alle' },

    // ACTIVITIES SECTION
    'Top Rated Activities': { fr: 'Activités les mieux notées', es: 'Actividades mejor valoradas', it: 'Attività più votate', de: 'Bestbewertete Aktivitäten' },
    'Loved by': { fr: 'Aimées par', es: 'Amadas por', it: 'Amate da', de: 'Geliebt von' },
    'our community': { fr: 'notre communauté', es: 'nuestra comunidad', it: 'la nostra comunità', de: 'unserer Community' },

    // RESTAURANTS SECTION
    'Restaurant Explorer': { fr: 'Explorateur de restaurants', es: 'Explorador de restaurantes', it: 'Esplora ristoranti', de: 'Restaurant-Erkundung' },
    'perfect table': { fr: 'table parfaite', es: 'mesa perfecta', it: 'tavolo perfetto', de: 'perfekten Tisch' },
    'Cuisine': { fr: 'Cuisine', es: 'Cocina', it: 'Cucina', de: 'Küche' },
    'All cuisines': { fr: 'Toutes les cuisines', es: 'Todas las cocinas', it: 'Tutte le cucine', de: 'Alle Küchen' },
    'French': { fr: 'Française', es: 'Francesa', it: 'Francese', de: 'Französisch' },
    'Italian': { fr: 'Italienne', es: 'Italiana', it: 'Italiana', de: 'Italienisch' },
    'Japanese': { fr: 'Japonaise', es: 'Japonesa', it: 'Giapponese', de: 'Japanisch' },
    'American': { fr: 'Américaine', es: 'Americana', it: 'Americana', de: 'Amerikanisch' },
    'Mediterranean': { fr: 'Méditerranéenne', es: 'Mediterránea', it: 'Mediterranea', de: 'Mediterran' },
    'Asian': { fr: 'Asiatique', es: 'Asiática', it: 'Asiatica', de: 'Asiatisch' },
    'Max Distance': { fr: 'Distance max', es: 'Distancia máx', it: 'Distanza max', de: 'Max. Entfernung' },
    'Min Rating': { fr: 'Note min', es: 'Valoración mín', it: 'Valutazione min', de: 'Min. Bewertung' },
    'Be the first to review': { fr: 'Soyez le premier à donner un avis', es: 'Sé el primero en opinar', it: 'Sii il primo a recensire', de: 'Sei der Erste, der bewertet' },

    // REVIEWS SECTION
    'Community Reviews': { fr: 'Avis de la communauté', es: 'Reseñas de la comunidad', it: 'Recensioni della community', de: 'Community-Bewertungen' },
    'See on Trustpilot': { fr: 'Voir sur Trustpilot', es: 'Ver en Trustpilot', it: 'Vedi su Trustpilot', de: 'Auf Trustpilot ansehen' },
    'See on Google Maps': { fr: 'Voir sur Google Maps', es: 'Ver en Google Maps', it: 'Vedi su Google Maps', de: 'Auf Google Maps ansehen' },
    'Load more reviews': { fr: 'Voir plus d\'avis', es: 'Cargar más reseñas', it: 'Carica più recensioni', de: 'Weitere Bewertungen laden' },
    'Reply': { fr: 'Répondre', es: 'Responder', it: 'Rispondi', de: 'Antworten' },
    'Write a review': { fr: 'Écrire un avis', es: 'Escribir una reseña', it: 'Scrivi una recensione', de: 'Bewertung schreiben' },

    // FOOTER
    'Product': { fr: 'Produit', es: 'Producto', it: 'Prodotto', de: 'Produkt' },
    'Community': { fr: 'Communauté', es: 'Comunidad', it: 'Community', de: 'Community' },
    'Company': { fr: 'Entreprise', es: 'Empresa', it: 'Azienda', de: 'Unternehmen' },
    'Write a Review': { fr: 'Écrire un avis', es: 'Escribir una reseña', it: 'Scrivi una recensione', de: 'Bewertung schreiben' },
    'All Reviews': { fr: 'Tous les avis', es: 'Todas las reseñas', it: 'Tutte le recensioni', de: 'Alle Bewertungen' },
    'Blog': { fr: 'Blog', es: 'Blog', it: 'Blog', de: 'Blog' },
    'About': { fr: 'À propos', es: 'Acerca de', it: 'Chi siamo', de: 'Über uns' },
    'Careers': { fr: 'Carrières', es: 'Empleo', it: 'Carriere', de: 'Karriere' },
    'Privacy': { fr: 'Confidentialité', es: 'Privacidad', it: 'Privacy', de: 'Datenschutz' },
    'Terms': { fr: 'Conditions', es: 'Términos', it: 'Termini', de: 'Bedingungen' },

    // AUTH MODAL
    'Welcome back': { fr: 'Bon retour', es: 'Bienvenido de nuevo', it: 'Bentornato', de: 'Willkommen zurück' },
    'First Name': { fr: 'Prénom', es: 'Nombre', it: 'Nome', de: 'Vorname' },
    'Email': { fr: 'Email', es: 'Correo electrónico', it: 'Email', de: 'E-Mail' },
    'Password': { fr: 'Mot de passe', es: 'Contraseña', it: 'Password', de: 'Passwort' },
    'Forgot password?': { fr: 'Mot de passe oublié ?', es: '¿Olvidaste la contraseña?', it: 'Password dimenticata?', de: 'Passwort vergessen?' },
    'Send reset email': { fr: 'Envoyer le lien', es: 'Enviar email', it: 'Invia email', de: 'E-Mail senden' },
    'Don\'t have an account?': { fr: 'Pas encore de compte ?', es: '¿No tienes una cuenta?', it: 'Non hai un account?', de: 'Noch kein Konto?' },

    // REVIEW MODAL
    'Your Rating': { fr: 'Votre note', es: 'Tu valoración', it: 'La tua valutazione', de: 'Deine Bewertung' },
    'Select a rating': { fr: 'Sélectionnez une note', es: 'Selecciona una valoración', it: 'Seleziona una valutazione', de: 'Bewertung auswählen' },
    'Review Title': { fr: 'Titre de l\'avis', es: 'Título de la reseña', it: 'Titolo della recensione', de: 'Titel der Bewertung' },
    'Your Review': { fr: 'Votre avis', es: 'Tu reseña', it: 'La tua recensione', de: 'Deine Bewertung' },
    'Trip Type': { fr: 'Type de séjour', es: 'Tipo de viaje', it: 'Tipo di viaggio', de: 'Reiseart' },
    'Optional': { fr: 'Optionnel', es: 'Opcional', it: 'Opzionale', de: 'Optional' },
    'Restaurant or Activity': { fr: 'Restaurant ou activité', es: 'Restaurante o actividad', it: 'Ristorante o attività', de: 'Restaurant oder Aktivität' },
    'Date of visit': { fr: 'Date de visite', es: 'Fecha de visita', it: 'Data della visita', de: 'Besuchsdatum' },
    'Publish My Review': { fr: 'Publier mon avis', es: 'Publicar mi reseña', it: 'Pubblica la mia recensione', de: 'Veröffentlichen' },

    // PAGES DÉTAILS
    'Visit official site': { fr: 'Visiter le site', es: 'Visitar sitio oficial', it: 'Visita il sito ufficiale', de: 'Offizielle Seite besuchen' },
    'Book / Visit site': { fr: 'Réserver / Visiter', es: 'Reservar / Visitar', it: 'Prenota / Visita', de: 'Buchen / Besuchen' },
    'Add to schedule': { fr: 'Ajouter au planning', es: 'Añadir al horario', it: 'Aggiungi al programma', de: 'Zum Zeitplan hinzufügen' },
    'AFYA reviews': { fr: 'avis AFYA', es: 'reseñas AFYA', it: 'recensioni AFYA', de: 'AFYA-Bewertungen' },
    'Address': { fr: 'Adresse', es: 'Dirección', it: 'Indirizzo', de: 'Adresse' },
    'Price range': { fr: 'Prix', es: 'Rango de precios', it: 'Fascia di prezzo', de: 'Preisspanne' },
    'Price': { fr: 'Prix', es: 'Precio', it: 'Prezzo', de: 'Preis' },
    'Distance': { fr: 'Distance', es: 'Distancia', it: 'Distanza', de: 'Entfernung' },
    'Duration (min)': { fr: 'Durée (min)', es: 'Duración (min)', it: 'Durata (min)', de: 'Dauer (Min)' },
    'About this': { fr: 'À propos de', es: 'Acerca de', it: 'Informazioni su', de: 'Über diese' },
    'A taste of': { fr: 'Un aperçu', es: 'Una muestra', it: 'Un assaggio', de: 'Ein Eindruck' },
    'opinion': { fr: 'd\'avis', es: 'de opinión', it: 'di opinione', de: 'der Meinung' },
    'activity': { fr: 'activité', es: 'actividad', it: 'attività', de: 'Aktivität' },
    'No reviews yet.': { fr: 'Pas encore d\'avis.', es: 'Aún no hay reseñas.', it: 'Nessuna recensione ancora.', de: 'Noch keine Bewertungen.' },
    'Be the first to share your experience!': { fr: 'Soyez le premier à partager votre expérience !', es: '¡Sé el primero en compartir tu experiencia!', it: 'Sii il primo a condividere la tua esperienza!', de: 'Sei der Erste, der seine Erfahrung teilt!' },

    // MON-ESPACE
    'My Wishlist': { fr: 'Ma wishlist', es: 'Mi lista de deseos', it: 'La mia wishlist', de: 'Meine Wishlist' },
    'My Programs': { fr: 'Mes programmes', es: 'Mis programas', it: 'I miei programmi', de: 'Meine Programme' },
    'New Program': { fr: 'Nouveau programme', es: 'Nuevo programa', it: 'Nuovo programma', de: 'Neues Programm' },
    'Your wishlist is empty': { fr: 'Votre wishlist est vide', es: 'Tu lista de deseos está vacía', it: 'La tua wishlist è vuota', de: 'Deine Wishlist ist leer' },
    'No programs yet': { fr: 'Pas encore de programmes', es: 'Aún no hay programas', it: 'Nessun programma ancora', de: 'Noch keine Programme' },
    'Create new program': { fr: 'Créer un programme', es: 'Crear nuevo programa', it: 'Crea nuovo programma', de: 'Neues Programm erstellen' },

    // PROGRAM PAGE
    'Day': { fr: 'Jour', es: 'Día', it: 'Giorno', de: 'Tag' },
    'No items planned for this day yet.': { fr: 'Aucun élément prévu pour ce jour.', es: 'Aún no hay elementos planeados para este día.', it: 'Nessun elemento previsto per questo giorno.', de: 'Noch keine Einträge für diesen Tag.' },
    'Danger zone': { fr: 'Zone dangereuse', es: 'Zona peligrosa', it: 'Zona di pericolo', de: 'Gefahrenzone' },
    'Delete this program': { fr: 'Supprimer ce programme', es: 'Eliminar este programa', it: 'Elimina questo programma', de: 'Dieses Programm löschen' },

    // PARAMETRES
    'Account Settings': { fr: 'Paramètres du compte', es: 'Ajustes de cuenta', it: 'Impostazioni account', de: 'Kontoeinstellungen' },
    'Profile': { fr: 'Profil', es: 'Perfil', it: 'Profilo', de: 'Profil' },
    'Security': { fr: 'Sécurité', es: 'Seguridad', it: 'Sicurezza', de: 'Sicherheit' },
    'Notifications': { fr: 'Notifications', es: 'Notificaciones', it: 'Notifiche', de: 'Benachrichtigungen' },
    'Danger Zone': { fr: 'Zone dangereuse', es: 'Zona peligrosa', it: 'Zona di pericolo', de: 'Gefahrenzone' },
    'Save changes': { fr: 'Enregistrer', es: 'Guardar cambios', it: 'Salva modifiche', de: 'Änderungen speichern' },
    'Save preferences': { fr: 'Enregistrer les préférences', es: 'Guardar preferencias', it: 'Salva preferenze', de: 'Einstellungen speichern' },
    'New password': { fr: 'Nouveau mot de passe', es: 'Nueva contraseña', it: 'Nuova password', de: 'Neues Passwort' },
    'Confirm new password': { fr: 'Confirmer le mot de passe', es: 'Confirmar contraseña', it: 'Conferma password', de: 'Passwort bestätigen' },
    'Update password': { fr: 'Mettre à jour', es: 'Actualizar contraseña', it: 'Aggiorna password', de: 'Passwort aktualisieren' },
    'Language': { fr: 'Langue', es: 'Idioma', it: 'Lingua', de: 'Sprache' },
    'Theme': { fr: 'Thème', es: 'Tema', it: 'Tema', de: 'Design' },
    'Light': { fr: 'Clair', es: 'Claro', it: 'Chiaro', de: 'Hell' },
    'Dark': { fr: 'Sombre', es: 'Oscuro', it: 'Scuro', de: 'Dunkel' },
    'Auto': { fr: 'Auto', es: 'Auto', it: 'Auto', de: 'Auto' },

    // ADD TO MODAL
    'Wishlist': { fr: 'Wishlist', es: 'Lista de deseos', it: 'Wishlist', de: 'Wishlist' },
    'Save as favorite for later': { fr: 'Enregistrer dans les favoris', es: 'Guardar como favorito', it: 'Salva come preferito', de: 'Als Favorit speichern' },
    'Add to a program': { fr: 'Ajouter à un programme', es: 'Añadir a un programa', it: 'Aggiungi a un programma', de: 'Zu einem Programm hinzufügen' },
    'Program name': { fr: 'Nom du programme', es: 'Nombre del programa', it: 'Nome del programma', de: 'Programmname' },
    'Start a new trip or itinerary': { fr: 'Commencer un nouveau séjour', es: 'Iniciar un nuevo viaje', it: 'Inizia un nuovo viaggio', de: 'Neue Reise starten' },

    // BOUTONS COMMUNS
    '+ Add to schedule': { fr: '+ Ajouter au planning', es: '+ Añadir al horario', it: '+ Aggiungi al programma', de: '+ Zum Zeitplan hinzufügen' },
    'Visit': { fr: 'Visiter', es: 'Visitar', it: 'Visita', de: 'Besuchen' },
    'Save': { fr: 'Enregistrer', es: 'Guardar', it: 'Salva', de: 'Speichern' },
    'Cancel': { fr: 'Annuler', es: 'Cancelar', it: 'Annulla', de: 'Abbrechen' },
    'Close': { fr: 'Fermer', es: 'Cerrar', it: 'Chiudi', de: 'Schließen' },
    'Delete': { fr: 'Supprimer', es: 'Eliminar', it: 'Elimina', de: 'Löschen' },
    'Edit': { fr: 'Modifier', es: 'Editar', it: 'Modifica', de: 'Bearbeiten' },
    'Send': { fr: 'Envoyer', es: 'Enviar', it: 'Invia', de: 'Senden' },
    'Submit': { fr: 'Soumettre', es: 'Enviar', it: 'Invia', de: 'Absenden' },
    'Confirm': { fr: 'Confirmer', es: 'Confirmar', it: 'Conferma', de: 'Bestätigen' },
    'Back': { fr: 'Retour', es: 'Atrás', it: 'Indietro', de: 'Zurück' },
    'Next': { fr: 'Suivant', es: 'Siguiente', it: 'Avanti', de: 'Weiter' },
    'Yes': { fr: 'Oui', es: 'Sí', it: 'Sì', de: 'Ja' },
    'No': { fr: 'Non', es: 'No', it: 'No', de: 'Nein' },

    // PARAMETRES — Sections
    'Account Settings': { fr: 'Paramètres du compte', es: 'Ajustes de cuenta', it: 'Impostazioni account', de: 'Kontoeinstellungen' },
    'Account': { fr: 'Compte', es: 'Cuenta', it: 'Account', de: 'Konto' },
    'Manage your profile, security and preferences': { fr: 'Gérez votre profil, sécurité et préférences', es: 'Gestiona tu perfil, seguridad y preferencias', it: 'Gestisci il tuo profilo, sicurezza e preferenze', de: 'Verwalte dein Profil, Sicherheit und Einstellungen' },
    'Update your personal information and avatar': { fr: 'Mettez à jour vos informations personnelles et votre avatar', es: 'Actualiza tu información personal y avatar', it: 'Aggiorna le tue informazioni personali e avatar', de: 'Aktualisiere deine persönlichen Daten und Avatar' },
    'Current avatar': { fr: 'Avatar actuel', es: 'Avatar actual', it: 'Avatar attuale', de: 'Aktueller Avatar' },
    'No avatar selected': { fr: 'Aucun avatar sélectionné', es: 'Ningún avatar seleccionado', it: 'Nessun avatar selezionato', de: 'Kein Avatar ausgewählt' },
    'Upload your photo': { fr: 'Téléchargez votre photo', es: 'Sube tu foto', it: 'Carica la tua foto', de: 'Foto hochladen' },
    'Choose from computer': { fr: 'Choisir depuis l\'ordinateur', es: 'Elegir desde el ordenador', it: 'Scegli dal computer', de: 'Vom Computer wählen' },
    'Remove photo': { fr: 'Supprimer la photo', es: 'Eliminar foto', it: 'Rimuovi foto', de: 'Foto entfernen' },
    'Or choose from the avatars below. JPG, PNG, WebP. Max 2MB.': { fr: 'Ou choisissez un avatar ci-dessous. JPG, PNG, WebP. Max 2 Mo.', es: 'O elige un avatar abajo. JPG, PNG, WebP. Máx 2MB.', it: 'O scegli un avatar qui sotto. JPG, PNG, WebP. Max 2MB.', de: 'Oder wähle einen Avatar unten. JPG, PNG, WebP. Max 2MB.' },
    'Choose your avatar': { fr: 'Choisissez votre avatar', es: 'Elige tu avatar', it: 'Scegli il tuo avatar', de: 'Wähle deinen Avatar' },
    'Adventurer': { fr: 'Aventurier', es: 'Aventurero', it: 'Avventuriero', de: 'Abenteurer' },
    'Lorelei': { fr: 'Lorelei', es: 'Lorelei', it: 'Lorelei', de: 'Lorelei' },
    'Big Smile': { fr: 'Grand sourire', es: 'Gran sonrisa', it: 'Grande sorriso', de: 'Großes Lächeln' },
    'Bottts': { fr: 'Robots', es: 'Robots', it: 'Robot', de: 'Roboter' },
    'Shapes': { fr: 'Formes', es: 'Formas', it: 'Forme', de: 'Formen' },
    'Email cannot be changed': { fr: 'L\'email ne peut pas être modifié', es: 'El correo no se puede cambiar', it: 'L\'email non può essere modificata', de: 'E-Mail kann nicht geändert werden' },
    'Member since': { fr: 'Membre depuis', es: 'Miembro desde', it: 'Membro dal', de: 'Mitglied seit' },
    'Last name': { fr: 'Nom', es: 'Apellido', it: 'Cognome', de: 'Nachname' },
    'Manage your password and account security': { fr: 'Gérez votre mot de passe et la sécurité du compte', es: 'Gestiona tu contraseña y seguridad', it: 'Gestisci la tua password e sicurezza', de: 'Verwalte dein Passwort und die Kontosicherheit' },
    'Choose what you want to be notified about': { fr: 'Choisissez ce dont vous voulez être notifié', es: 'Elige sobre qué quieres ser notificado', it: 'Scegli di cosa vuoi essere notificato', de: 'Wähle, worüber du benachrichtigt werden möchtest' },
    'Customize your AFYA experience': { fr: 'Personnalisez votre expérience AFYA', es: 'Personaliza tu experiencia AFYA', it: 'Personalizza la tua esperienza AFYA', de: 'Passe dein AFYA-Erlebnis an' },
    'Irreversible actions — proceed with caution': { fr: 'Actions irréversibles — procédez avec prudence', es: 'Acciones irreversibles — procede con cuidado', it: 'Azioni irreversibili — procedi con cautela', de: 'Unwiderrufliche Aktionen — vorsichtig vorgehen' },
    'Delete account': { fr: 'Supprimer le compte', es: 'Eliminar cuenta', it: 'Elimina account', de: 'Konto löschen' },
    'Delete my account': { fr: 'Supprimer mon compte', es: 'Eliminar mi cuenta', it: 'Elimina il mio account', de: 'Mein Konto löschen' },
    'Once you delete your account, there is no going back. All your data will be permanently removed.': { fr: 'Une fois votre compte supprimé, vous ne pourrez pas revenir en arrière. Toutes vos données seront supprimées définitivement.', es: 'Una vez que elimines tu cuenta, no hay vuelta atrás. Todos tus datos serán eliminados permanentemente.', it: 'Una volta eliminato il tuo account, non si potrà tornare indietro. Tutti i tuoi dati saranno rimossi permanentemente.', de: 'Sobald du dein Konto löschst, gibt es kein Zurück. Alle deine Daten werden dauerhaft entfernt.' },
    'Review approved': { fr: 'Avis approuvé', es: 'Reseña aprobada', it: 'Recensione approvata', de: 'Bewertung genehmigt' },
    'Review rejected': { fr: 'Avis rejeté', es: 'Reseña rechazada', it: 'Recensione respinta', de: 'Bewertung abgelehnt' },
    'New replies': { fr: 'Nouvelles réponses', es: 'Nuevas respuestas', it: 'Nuove risposte', de: 'Neue Antworten' },
    'Report updates': { fr: 'Mises à jour de signalement', es: 'Actualizaciones de informes', it: 'Aggiornamenti report', de: 'Meldungsupdates' },
    'News & updates': { fr: 'Actualités et nouveautés', es: 'Noticias y actualizaciones', it: 'Notizie e aggiornamenti', de: 'Neuigkeiten' },

    // MON-ESPACE
    'Welcome back,': { fr: 'Bon retour,', es: 'Bienvenido de nuevo,', it: 'Bentornato,', de: 'Willkommen zurück,' },
    'Your saved places, your trips, your memories.': { fr: 'Vos lieux enregistrés, vos voyages, vos souvenirs.', es: 'Tus lugares guardados, tus viajes, tus recuerdos.', it: 'I tuoi luoghi salvati, i tuoi viaggi, i tuoi ricordi.', de: 'Deine gespeicherten Orte, Reisen und Erinnerungen.' },
    'WISHLIST': { fr: 'WISHLIST', es: 'LISTA DESEOS', it: 'WISHLIST', de: 'WISHLIST' },
    'MY PROGRAMS': { fr: 'MES PROGRAMMES', es: 'MIS PROGRAMAS', it: 'I MIEI PROGRAMMI', de: 'MEINE PROGRAMME' },
    'Your wishlist is empty': { fr: 'Votre wishlist est vide', es: 'Tu lista de deseos está vacía', it: 'La tua wishlist è vuota', de: 'Deine Wishlist ist leer' },
    'Save restaurants and activities you want to explore later': { fr: 'Enregistrez les restaurants et activités à explorer plus tard', es: 'Guarda restaurantes y actividades para explorar después', it: 'Salva ristoranti e attività da esplorare in seguito', de: 'Speichere Restaurants und Aktivitäten zum späteren Erkunden' },
    'Discover places': { fr: 'Découvrir des lieux', es: 'Descubrir lugares', it: 'Scopri luoghi', de: 'Orte entdecken' },
    'Browse places': { fr: 'Parcourir les lieux', es: 'Explorar lugares', it: 'Esplora luoghi', de: 'Orte durchsuchen' },
    'Create a program to plan your trip day by day': { fr: 'Créez un programme pour planifier votre séjour jour par jour', es: 'Crea un programa para planificar tu viaje día a día', it: 'Crea un programma per pianificare il tuo viaggio giorno per giorno', de: 'Erstelle ein Programm, um deine Reise Tag für Tag zu planen' },

    // PROGRAM PAGE
    'days': { fr: 'jours', es: 'días', it: 'giorni', de: 'Tage' },
    'items': { fr: 'éléments', es: 'elementos', it: 'elementi', de: 'Einträge' },
    'item': { fr: 'élément', es: 'elemento', it: 'elemento', de: 'Eintrag' },
    'No dates set': { fr: 'Pas de dates', es: 'Sin fechas', it: 'Nessuna data', de: 'Keine Daten' },

    // PARAMETRES — Security section
    'At least 8 characters': { fr: 'Au moins 8 caractères', es: 'Al menos 8 caracteres', it: 'Almeno 8 caratteri', de: 'Mindestens 8 Zeichen' },
    'Must be at least 8 characters long': { fr: 'Doit faire au moins 8 caractères', es: 'Debe tener al menos 8 caracteres', it: 'Deve essere di almeno 8 caratteri', de: 'Muss mindestens 8 Zeichen lang sein' },
    'Re-type your new password': { fr: 'Confirmez votre nouveau mot de passe', es: 'Vuelve a escribir tu nueva contraseña', it: 'Riscrivi la tua nuova password', de: 'Wiederhole dein neues Passwort' },
    'Tip: Use a strong password mixing uppercase, lowercase, numbers and symbols.': { fr: 'Astuce : utilisez un mot de passe fort mélangeant majuscules, minuscules, chiffres et symboles.', es: 'Consejo: usa una contraseña fuerte que combine mayúsculas, minúsculas, números y símbolos.', it: 'Consiglio: usa una password forte con maiuscole, minuscole, numeri e simboli.', de: 'Tipp: Verwende ein starkes Passwort mit Groß-, Kleinbuchstaben, Zahlen und Symbolen.' },
    'Tip:': { fr: 'Astuce :', es: 'Consejo:', it: 'Consiglio:', de: 'Tipp:' },
    'Use a strong password mixing uppercase, lowercase, numbers and symbols.': { fr: 'Utilisez un mot de passe fort mélangeant majuscules, minuscules, chiffres et symboles.', es: 'Usa una contraseña fuerte que combine mayúsculas, minúsculas, números y símbolos.', it: 'Usa una password forte con maiuscole, minuscole, numeri e simboli.', de: 'Verwende ein starkes Passwort mit Groß-, Kleinbuchstaben, Zahlen und Symbolen.' },

    // PARAMETRES — Notifications section
    'When one of your reviews is approved by moderators': { fr: 'Quand l\'un de vos avis est approuvé par les modérateurs', es: 'Cuando una de tus reseñas es aprobada por moderadores', it: 'Quando una delle tue recensioni è approvata dai moderatori', de: 'Wenn eine deiner Bewertungen von Moderatoren genehmigt wird' },
    'When one of your reviews is rejected with a reason': { fr: 'Quand l\'un de vos avis est rejeté avec une raison', es: 'Cuando una de tus reseñas es rechazada con un motivo', it: 'Quando una delle tue recensioni è respinta con un motivo', de: 'Wenn eine deiner Bewertungen mit einem Grund abgelehnt wird' },
    'When someone replies to your reviews or replies': { fr: 'Quand quelqu\'un répond à vos avis ou réponses', es: 'Cuando alguien responde a tus reseñas o respuestas', it: 'Quando qualcuno risponde alle tue recensioni o risposte', de: 'Wenn jemand auf deine Bewertungen oder Antworten antwortet' },
    'When your report is reviewed by moderators': { fr: 'Quand votre signalement est traité par les modérateurs', es: 'Cuando tu informe es revisado por moderadores', it: 'Quando il tuo report è esaminato dai moderatori', de: 'Wenn deine Meldung von Moderatoren überprüft wird' },
    'Product news, tips, and travel inspiration (optional)': { fr: 'Actualités, conseils et inspirations de voyage (optionnel)', es: 'Noticias, consejos e inspiración de viaje (opcional)', it: 'Notizie, consigli e ispirazione di viaggio (opzionale)', de: 'Produktneuheiten, Tipps und Reiseinspirationen (optional)' },
    
    // PARAMETRES — Notifications avec emojis (matching exact)
    '✅ Review approved': { fr: '✅ Avis approuvé', es: '✅ Reseña aprobada', it: '✅ Recensione approvata', de: '✅ Bewertung genehmigt' },
    '⚠️ Review rejected': { fr: '⚠️ Avis rejeté', es: '⚠️ Reseña rechazada', it: '⚠️ Recensione respinta', de: '⚠️ Bewertung abgelehnt' },
    '💬 New replies': { fr: '💬 Nouvelles réponses', es: '💬 Nuevas respuestas', it: '💬 Nuove risposte', de: '💬 Neue Antworten' },
    '🚨 Report updates': { fr: '🚨 Mises à jour de signalement', es: '🚨 Actualizaciones de informes', it: '🚨 Aggiornamenti report', de: '🚨 Meldungsupdates' },
    '📣 News & updates': { fr: '📣 Actualités et nouveautés', es: '📣 Noticias y novedades', it: '📣 Notizie e aggiornamenti', de: '📣 Neuigkeiten' },
    
    // PARAMETRES — Boutons
    '💾 Save preferences': { fr: '💾 Enregistrer les préférences', es: '💾 Guardar preferencias', it: '💾 Salva preferenze', de: '💾 Einstellungen speichern' },
    '💾 Save changes': { fr: '💾 Enregistrer', es: '💾 Guardar cambios', it: '💾 Salva modifiche', de: '💾 Änderungen speichern' },
    '🔐 Update password': { fr: '🔐 Mettre à jour le mot de passe', es: '🔐 Actualizar contraseña', it: '🔐 Aggiorna password', de: '🔐 Passwort aktualisieren' },
    '🗑️ Delete my account': { fr: '🗑️ Supprimer mon compte', es: '🗑️ Eliminar mi cuenta', it: '🗑️ Elimina il mio account', de: '🗑️ Mein Konto löschen' },
    '📸 Choose from computer': { fr: '📸 Choisir depuis l\'ordinateur', es: '📸 Elegir desde el ordenador', it: '📸 Scegli dal computer', de: '📸 Vom Computer wählen' },
    '🗑️ Remove photo': { fr: '🗑️ Supprimer la photo', es: '🗑️ Eliminar foto', it: '🗑️ Rimuovi foto', de: '🗑️ Foto entfernen' },
    '📸 Upload your photo': { fr: '📸 Téléchargez votre photo', es: '📸 Sube tu foto', it: '📸 Carica la tua foto', de: '📸 Foto hochladen' },
    
    // PARAMETRES — Theme cards
    '☀️ Light': { fr: '☀️ Clair', es: '☀️ Claro', it: '☀️ Chiaro', de: '☀️ Hell' },
    '🌙 Dark': { fr: '🌙 Sombre', es: '🌙 Oscuro', it: '🌙 Scuro', de: '🌙 Dunkel' },
    '⚙️ Auto': { fr: '⚙️ Auto', es: '⚙️ Auto', it: '⚙️ Auto', de: '⚙️ Auto' },
    '🌐 Language': { fr: '🌐 Langue', es: '🌐 Idioma', it: '🌐 Lingua', de: '🌐 Sprache' },
    '🎨 Theme': { fr: '🎨 Thème', es: '🎨 Tema', it: '🎨 Tema', de: '🎨 Design' },
    
    // PARAMETRES — Sidebar avec emojis
    '👤 Profile': { fr: '👤 Profil', es: '👤 Perfil', it: '👤 Profilo', de: '👤 Profil' },
    '🔐 Security': { fr: '🔐 Sécurité', es: '🔐 Seguridad', it: '🔐 Sicurezza', de: '🔐 Sicherheit' },
    '🔔 Notifications': { fr: '🔔 Notifications', es: '🔔 Notificaciones', it: '🔔 Notifiche', de: '🔔 Benachrichtigungen' },
    '🎨 Preferences': { fr: '🎨 Préférences', es: '🎨 Preferencias', it: '🎨 Preferenze', de: '🎨 Präferenzen' },
    '⚠️ Danger Zone': { fr: '⚠️ Zone dangereuse', es: '⚠️ Zona peligrosa', it: '⚠️ Zona di pericolo', de: '⚠️ Gefahrenzone' },
    
    // PARAMETRES — Danger zone
    '⚠️ Delete account': { fr: '⚠️ Supprimer le compte', es: '⚠️ Eliminar cuenta', it: '⚠️ Elimina account', de: '⚠️ Konto löschen' },
    'Delete account': { fr: 'Supprimer le compte', es: 'Eliminar cuenta', it: 'Elimina account', de: 'Konto löschen' },
    
    // MON-ESPACE — boutons et emojis
    '❤️ Wishlist': { fr: '❤️ Wishlist', es: '❤️ Lista de deseos', it: '❤️ Wishlist', de: '❤️ Wishlist' },
    '📅 My Programs': { fr: '📅 Mes programmes', es: '📅 Mis programas', it: '📅 I miei programmi', de: '📅 Meine Programme' },
    '+ New Program': { fr: '+ Nouveau programme', es: '+ Nuevo programa', it: '+ Nuovo programma', de: '+ Neues Programm' },
    
    // PLANNER — Boutons activités AVEC emojis (matching exact)
    '🍽 Food': { fr: '🍽 Cuisine', es: '🍽 Comida', it: '🍽 Cibo', de: '🍽 Essen' },
    '🍽️ Food': { fr: '🍽️ Cuisine', es: '🍽️ Comida', it: '🍽️ Cibo', de: '🍽️ Essen' },
    '🌿 Outdoors': { fr: '🌿 Plein air', es: '🌿 Aire libre', it: '🌿 All\'aperto', de: '🌿 Draußen' },
    '🏛 Culture': { fr: '🏛 Culture', es: '🏛 Cultura', it: '🏛 Cultura', de: '🏛 Kultur' },
    '🏛️ Culture': { fr: '🏛️ Culture', es: '🏛️ Cultura', it: '🏛️ Cultura', de: '🏛️ Kultur' },
    '⚽ Sports': { fr: '⚽ Sports', es: '⚽ Deportes', it: '⚽ Sport', de: '⚽ Sport' },
    '📸 Sightseeing': { fr: '📸 Tourisme', es: '📸 Turismo', it: '📸 Visite turistiche', de: '📸 Sehenswürdigkeiten' },
    '🎵 Nightlife': { fr: '🎵 Vie nocturne', es: '🎵 Vida nocturna', it: '🎵 Vita notturna', de: '🎵 Nachtleben' },
    '🎶 Nightlife': { fr: '🎶 Vie nocturne', es: '🎶 Vida nocturna', it: '🎶 Vita notturna', de: '🎶 Nachtleben' },
    '🧘 Wellness': { fr: '🧘 Bien-être', es: '🧘 Bienestar', it: '🧘 Benessere', de: '🧘 Wellness' },
    '🧘‍♀️ Wellness': { fr: '🧘‍♀️ Bien-être', es: '🧘‍♀️ Bienestar', it: '🧘‍♀️ Benessere', de: '🧘‍♀️ Wellness' },
    '🛍 Shopping': { fr: '🛍 Shopping', es: '🛍 Compras', it: '🛍 Shopping', de: '🛍 Einkaufen' },
    '🛍️ Shopping': { fr: '🛍️ Shopping', es: '🛍️ Compras', it: '🛍️ Shopping', de: '🛍️ Einkaufen' },
    '🎭 Shows': { fr: '🎭 Spectacles', es: '🎭 Espectáculos', it: '🎭 Spettacoli', de: '🎭 Shows' },
    
    // PLANNER — Boutons "ALL"
    '🌟 All': { fr: '🌟 Tout', es: '🌟 Todo', it: '🌟 Tutto', de: '🌟 Alle' },
    '✨ All': { fr: '✨ Tout', es: '✨ Todo', it: '✨ Tutto', de: '✨ Alle' },
    
    // REVIEWS — Boutons avec emoji
    '✏️ Write a review': { fr: '✏️ Écrire un avis', es: '✏️ Escribir reseña', it: '✏️ Scrivi recensione', de: '✏️ Bewertung schreiben' },
    '📝 Write a review': { fr: '📝 Écrire un avis', es: '📝 Escribir reseña', it: '📝 Scrivi recensione', de: '📝 Bewertung schreiben' },
    
    // REVIEWS — Compteurs dynamiques (le nombre est conservé via regex côté JS)
    '__based_on_reviews__': { 
      _pattern: /^Based on (\d+) reviews?$/,
      _template: { 
        fr: 'Basé sur $1 avis', 
        es: 'Basado en $1 reseñas', 
        it: 'Basato su $1 recensioni', 
        de: 'Basierend auf $1 Bewertungen' 
      }
    },
    '__showing_restaurants__': {
      _pattern: /^Showing (\d+) restaurants?$/,
      _template: {
        fr: 'Affichage de $1 restaurants',
        es: 'Mostrando $1 restaurantes',
        it: 'Mostrando $1 ristoranti',
        de: 'Zeige $1 Restaurants'
      }
    },
    '__showing_activities__': {
      _pattern: /^Showing (\d+) activities$/,
      _template: {
        fr: 'Affichage de $1 activités',
        es: 'Mostrando $1 actividades',
        it: 'Mostrando $1 attività',
        de: 'Zeige $1 Aktivitäten'
      }
    },
    '__based_on_x_reviews__': {
      _pattern: /^Based on (\d+) review$/,
      _template: {
        fr: 'Basé sur $1 avis',
        es: 'Basado en $1 reseña',
        it: 'Basato su $1 recensione',
        de: 'Basierend auf $1 Bewertung'
      }
    },

    // SECTION RESTAURANTS / ACTIVITIES — Sub-headings
    'Find the': { fr: 'Trouvez la', es: 'Encuentra la', it: 'Trova il', de: 'Finde den' },
    'perfect table': { fr: 'table parfaite', es: 'mesa perfecta', it: 'tavolo perfetto', de: 'perfekten Tisch' },
    'Browse, filter, read real guest reviews and add to your schedule.': { fr: 'Parcourez, filtrez, lisez de vrais avis et ajoutez à votre planning.', es: 'Explora, filtra, lee reseñas reales y añade a tu horario.', it: 'Sfoglia, filtra, leggi recensioni reali e aggiungi al tuo programma.', de: 'Durchsuche, filtere, lies echte Bewertungen und füge zum Zeitplan hinzu.' },
    'Hand-picked by AI and validated by thousands of real travellers.': { fr: 'Sélectionnées par l\'IA et validées par des milliers de vrais voyageurs.', es: 'Seleccionadas por la IA y validadas por miles de viajeros reales.', it: 'Selezionate dall\'AI e convalidate da migliaia di veri viaggiatori.', de: 'Von der KI handverlesen und von Tausenden echten Reisenden bestätigt.' },

    // RESTAURANTS — Filtres et options
    'Any': { fr: 'Toutes', es: 'Cualquiera', it: 'Qualsiasi', de: 'Alle' },
    'Distance max': { fr: 'Distance max', es: 'Distancia máx', it: 'Distanza max', de: 'Max. Entfernung' },
    'Note min': { fr: 'Note min', es: 'Valoración mín', it: 'Voto min', de: 'Min. Bewertung' },
    'BUDGET ($)': { fr: 'BUDGET ($)', es: 'PRESUPUESTO ($)', it: 'BUDGET ($)', de: 'BUDGET ($)' },
    'Top': { fr: 'Top', es: 'Top', it: 'Top', de: 'Top' },
    'Near': { fr: 'Proche', es: 'Cerca', it: 'Vicino', de: 'Nah' },
    'Most': { fr: 'Plus', es: 'Más', it: 'Più', de: 'Mehr' },
    'Showing 4 restaurants': { fr: 'Affichage de 4 restaurants', es: 'Mostrando 4 restaurantes', it: 'Mostrando 4 ristoranti', de: 'Zeige 4 Restaurants' },

    // REVIEWS SECTION détaillées
    'What travellers': { fr: 'Ce que les voyageurs', es: 'Lo que dicen', it: 'Cosa dicono', de: 'Was Reisende' },
    'are saying': { fr: 'en disent', es: 'los viajeros', it: 'i viaggiatori', de: 'sagen' },
    'Write a review': { fr: 'Écrire un avis', es: 'Escribir reseña', it: 'Scrivi recensione', de: 'Bewertung schreiben' },
    'Based on': { fr: 'Basé sur', es: 'Basado en', it: 'Basato su', de: 'Basierend auf' },
    'reviews': { fr: 'avis', es: 'reseñas', it: 'recensioni', de: 'Bewertungen' },

    // FEATURES SECTION
    'Why AFYA': { fr: 'Pourquoi AFYA', es: 'Por qué AFYA', it: 'Perché AFYA', de: 'Warum AFYA' },
    'Everything in': { fr: 'Tout au', es: 'Todo en', it: 'Tutto in', de: 'Alles an' },
    'one place': { fr: 'même endroit', es: 'un lugar', it: 'un posto', de: 'einem Ort' },
    'AI Planning': { fr: 'Planification IA', es: 'Planificación IA', it: 'Pianificazione AI', de: 'KI-Planung' },
    'Context-aware AI builds full-day schedules tailored to your group, budget and interests.': { fr: 'Une IA contextuelle construit des plannings adaptés à votre groupe, budget et centres d\'intérêt.', es: 'Una IA contextual crea horarios adaptados a tu grupo, presupuesto e intereses.', it: 'L\'AI contestuale crea programmi adattati al tuo gruppo, budget e interessi.', de: 'Kontextbewusste KI erstellt Tagespläne, die auf deine Gruppe, dein Budget und deine Interessen zugeschnitten sind.' },
    'Real Reviews': { fr: 'Vrais avis', es: 'Reseñas reales', it: 'Recensioni reali', de: 'Echte Bewertungen' },
    'Thousands of verified reviews from AFYA users, Trustpilot, and Google Maps.': { fr: 'Des milliers d\'avis vérifiés provenant des utilisateurs AFYA, Trustpilot et Google Maps.', es: 'Miles de reseñas verificadas de usuarios AFYA, Trustpilot y Google Maps.', it: 'Migliaia di recensioni verificate da utenti AFYA, Trustpilot e Google Maps.', de: 'Tausende von verifizierten Bewertungen von AFYA-Nutzern, Trustpilot und Google Maps.' },
    'Calendar Sync': { fr: 'Synchro calendrier', es: 'Sincronización con calendario', it: 'Sincronizzazione calendario', de: 'Kalender-Synchronisation' },
    'Every activity syncs to your phone\'s calendar with departure reminders.': { fr: 'Chaque activité se synchronise avec votre calendrier avec des rappels de départ.', es: 'Cada actividad se sincroniza con tu calendario con recordatorios de salida.', it: 'Ogni attività si sincronizza con il tuo calendario con promemoria di partenza.', de: 'Jede Aktivität wird mit deinem Kalender synchronisiert, inklusive Abfahrtserinnerungen.' },
    'Budget Control': { fr: 'Contrôle du budget', es: 'Control del presupuesto', it: 'Controllo budget', de: 'Budgetkontrolle' },
    'Set precise min/max budgets — AFYA only shows what fits.': { fr: 'Définissez des budgets min/max précis — AFYA n\'affiche que ce qui convient.', es: 'Establece presupuestos mín/máx precisos — AFYA solo muestra lo que encaja.', it: 'Imposta budget min/max precisi — AFYA mostra solo ciò che si adatta.', de: 'Lege präzise Min/Max-Budgets fest — AFYA zeigt nur, was passt.' },
    'Radius Filters': { fr: 'Filtres de rayon', es: 'Filtros de radio', it: 'Filtri di raggio', de: 'Radius-Filter' },
    'From 500m walks to 50km day trips — total control of your range.': { fr: 'Des balades de 500m aux excursions de 50km — contrôle total de votre rayon.', es: 'Desde caminatas de 500m hasta excursiones de 50km — control total de tu alcance.', it: 'Da passeggiate di 500m a gite di 50km — controllo totale del tuo raggio.', de: 'Von 500m-Spaziergängen bis zu 50km-Tagesausflügen — totale Kontrolle über deine Reichweite.' },
    'Hotel Packages': { fr: 'Packs hôtels', es: 'Paquetes hoteleros', it: 'Pacchetti hotel', de: 'Hotel-Pakete' },
    'Multi-day trips include curated hotel suggestions per night.': { fr: 'Les séjours multi-jours incluent des suggestions d\'hôtels sélectionnés par nuit.', es: 'Los viajes de varios días incluyen sugerencias de hoteles seleccionados por noche.', it: 'I viaggi di più giorni includono suggerimenti di hotel selezionati per notte.', de: 'Mehrtägige Reisen enthalten kuratierte Hotelvorschläge pro Nacht.' },

    // CTA FINAL
    'Join 50,000+ people': { fr: 'Rejoignez 50 000+ personnes', es: 'Únete a 50.000+ personas', it: 'Unisciti a 50.000+ persone', de: 'Schließe dich 50.000+ Menschen an' },
    'planning better days': { fr: 'qui planifient mieux leurs journées', es: 'planificando días mejores', it: 'che pianificano giorni migliori', de: 'die bessere Tage planen' },
    'Free to start. No credit card required.': { fr: 'Gratuit pour commencer. Pas de carte bancaire requise.', es: 'Gratis para empezar. Sin tarjeta de crédito.', it: 'Inizio gratuito. Nessuna carta di credito richiesta.', de: 'Kostenloser Start. Keine Kreditkarte erforderlich.' },
    'Start Planning Free': { fr: 'Commencer gratuitement', es: 'Empezar gratis', it: 'Inizia gratis', de: 'Kostenlos starten' },
    'Start planning free': { fr: 'Commencer gratuitement', es: 'Empezar gratis', it: 'Inizia gratis', de: 'Kostenlos starten' },

    // PLANNER — État de chargement IA
    'Generating…': { fr: 'Génération…', es: 'Generando…', it: 'Generando…', de: 'Generieren…' },
    'Generating...': { fr: 'Génération...', es: 'Generando...', it: 'Generando...', de: 'Generieren...' },

    // PLANNER — Toggle Nightlife
    '🌙 Include nightlife activities?': { fr: '🌙 Inclure les activités nocturnes ?', es: '🌙 ¿Incluir actividades nocturnas?', it: '🌙 Includere attività notturne?', de: '🌙 Nachtleben einschließen?' },
    'AFYA AI will recommend evening/night activities if available (bars, shows, jazz clubs, etc.)': { fr: 'AFYA IA recommandera des activités en soirée si disponibles (bars, spectacles, clubs de jazz, etc.)', es: 'AFYA IA recomendará actividades nocturnas si están disponibles (bares, espectáculos, clubs de jazz, etc.)', it: 'AFYA AI consiglierà attività serali se disponibili (bar, spettacoli, jazz club, ecc.)', de: 'AFYA AI empfiehlt Abend-/Nachtaktivitäten, wenn verfügbar (Bars, Shows, Jazzclubs usw.)' },

    // PLANNER — Timeline : coûts & badges
    'Estimated total': { fr: 'Total estimé', es: 'Total estimado', it: 'Totale stimato', de: 'Geschätztes Gesamtbudget' },
    'Free day!': { fr: 'Journée gratuite !', es: '¡Día gratis!', it: 'Giornata gratuita!', de: 'Kostenloser Tag!' },
    '🆓 Free day!': { fr: '🆓 Journée gratuite !', es: '🆓 ¡Día gratis!', it: '🆓 Giornata gratuita!', de: '🆓 Kostenloser Tag!' },
    '🆓 Free': { fr: '🆓 Gratuit', es: '🆓 Gratis', it: '🆓 Gratuito', de: '🆓 Kostenlos' },
    'Restaurant': { fr: 'Restaurant', es: 'Restaurante', it: 'Ristorante', de: 'Restaurant' },
    '⚠ Hours not verified': { fr: '⚠ Horaires non vérifiés', es: '⚠ Horarios no verificados', it: '⚠ Orari non verificati', de: '⚠ Öffnungszeiten nicht bestätigt' },
    'No results found for this city. Try expanding your radius or adjusting filters.': { fr: 'Aucun résultat pour cette ville. Essayez d\'élargir le rayon ou changer les filtres.', es: 'Sin resultados para esta ciudad. Prueba a ampliar el radio o cambiar los filtros.', it: 'Nessun risultato per questa città. Prova ad ampliare il raggio o cambiare i filtri.', de: 'Keine Ergebnisse für diese Stadt. Erweitere den Radius oder passe die Filter an.' },

    // PLANNER — Patterns dynamiques (heure dans la timeline)
    '__until_time__': {
      _pattern: /^Until (\d{2}:\d{2})$/,
      _template: { fr: "Jusqu'à $1", es: 'Hasta las $1', it: 'Fino alle $1', de: 'Bis $1 Uhr' }
    },
    '__leave_by_activity__': {
      _pattern: /^Leave by (\d{2}:\d{2}) for your next activity$/,
      _template: { fr: 'Partir avant $1 pour la prochaine activité', es: 'Salir antes de las $1 para tu próxima actividad', it: 'Partire entro le $1 per la prossima attività', de: 'Vor $1 Uhr zur nächsten Aktivität aufbrechen' }
    },

    // ═══ CONTACT PAGE ═══
    'GET IN TOUCH': { fr: 'NOUS CONTACTER', es: 'CONTÁCTANOS', it: 'CONTATTACI', de: 'KONTAKT AUFNEHMEN' },
    'talk': { fr: 'discuter', es: 'hablar', it: 'parlare', de: 'reden' },
    "Questions, feedback, partnership opportunities — we'd love to hear from you. We reply within 48 hours.": { fr: 'Questions, retours, opportunités de partenariat — nous serions ravis de vous entendre. Nous répondons sous 48 heures.', es: 'Preguntas, comentarios, oportunidades de colaboración — nos encantaría saber de ti. Respondemos en 48 horas.', it: 'Domande, feedback, opportunità di partnership — saremmo felici di sentirti. Rispondiamo entro 48 ore.', de: 'Fragen, Feedback, Partnerschaftsmöglichkeiten — wir freuen uns, von Ihnen zu hören. Wir antworten innerhalb von 48 Stunden.' },
    'Name': { fr: 'Nom', es: 'Nombre', it: 'Nome', de: 'Name' },
    'Email': { fr: 'Email', es: 'Correo', it: 'Email', de: 'E-Mail' },
    'Subject': { fr: 'Sujet', es: 'Asunto', it: 'Oggetto', de: 'Betreff' },
    '— Choose a topic —': { fr: '— Choisir un sujet —', es: '— Elige un tema —', it: '— Scegli un argomento —', de: '— Thema wählen —' },
    'General question': { fr: 'Question générale', es: 'Pregunta general', it: 'Domanda generale', de: 'Allgemeine Frage' },
    'Feedback or suggestion': { fr: 'Retour ou suggestion', es: 'Comentario o sugerencia', it: 'Feedback o suggerimento', de: 'Feedback oder Vorschlag' },
    'Partnership / Press': { fr: 'Partenariat / Presse', es: 'Colaboración / Prensa', it: 'Partnership / Stampa', de: 'Partnerschaft / Presse' },
    'Bug report': { fr: 'Signaler un bug', es: 'Reportar un error', it: 'Segnalare un bug', de: 'Fehler melden' },
    'Account issue': { fr: 'Problème de compte', es: 'Problema de cuenta', it: 'Problema con account', de: 'Konto-Problem' },
    'Other': { fr: 'Autre', es: 'Otro', it: 'Altro', de: 'Sonstiges' },
    'Message': { fr: 'Message', es: 'Mensaje', it: 'Messaggio', de: 'Nachricht' },
    'Send message': { fr: 'Envoyer le message', es: 'Enviar mensaje', it: 'Invia messaggio', de: 'Nachricht senden' },
    'Sending…': { fr: 'Envoi…', es: 'Enviando…', it: 'Invio in corso…', de: 'Wird gesendet…' },
    'Thanks! Your message is on its way.': { fr: 'Merci ! Votre message est en route.', es: '¡Gracias! Tu mensaje está en camino.', it: 'Grazie! Il tuo messaggio è stato inviato.', de: 'Danke! Ihre Nachricht ist unterwegs.' },
    "We'll get back to you within 48 hours.": { fr: 'Nous vous répondrons sous 48 heures.', es: 'Te responderemos en 48 horas.', it: 'Ti risponderemo entro 48 ore.', de: 'Wir melden uns innerhalb von 48 Stunden bei Ihnen.' },
    'Or email us directly at': { fr: 'Ou envoyez-nous un email directement à', es: 'O envíanos un correo directamente a', it: 'Oppure scrivici direttamente a', de: 'Oder schreiben Sie uns direkt an' },
    'Please enter your name.': { fr: 'Veuillez saisir votre nom.', es: 'Por favor, introduce tu nombre.', it: 'Inserisci il tuo nome.', de: 'Bitte geben Sie Ihren Namen ein.' },
    'Please enter a valid email.': { fr: 'Veuillez saisir un email valide.', es: 'Por favor, introduce un correo válido.', it: 'Inserisci un indirizzo email valido.', de: 'Bitte geben Sie eine gültige E-Mail ein.' },
    'Please choose a subject.': { fr: 'Veuillez choisir un sujet.', es: 'Por favor, elige un asunto.', it: 'Seleziona un argomento.', de: 'Bitte wählen Sie einen Betreff.' },
    'Please write a message of at least 10 characters.': { fr: 'Veuillez écrire un message d\'au moins 10 caractères.', es: 'Escribe un mensaje de al menos 10 caracteres.', it: 'Scrivi un messaggio di almeno 10 caratteri.', de: 'Bitte schreiben Sie eine Nachricht mit mindestens 10 Zeichen.' },
    'Could not send your message. Please try again or email us directly.': { fr: 'Impossible d\'envoyer votre message. Réessayez ou envoyez-nous un email directement.', es: 'No se pudo enviar tu mensaje. Inténtalo de nuevo o escríbenos directamente.', it: 'Impossibile inviare il messaggio. Riprova o scrivici direttamente.', de: 'Nachricht konnte nicht gesendet werden. Bitte erneut versuchen oder direkt schreiben.' },


    // ═══ STUDENT / PRICING ═══
    '🎓 Student / Under 26 pricing': { fr: '🎓 Tarif étudiant / -26 ans', es: '🎓 Tarifa estudiante / Menores de 26', it: '🎓 Tariffa studenti / Under 26', de: '🎓 Studenten / Unter 26 Preis' },
    'Apply student / under-26 discounts where available (national museums are free for under-26 EU residents)': { fr: 'Appliquer les réductions étudiant / -26 ans quand disponibles (les musées nationaux sont gratuits pour les -26 ans ressortissants UE)', es: 'Aplicar descuentos de estudiante / menores de 26 cuando estén disponibles (los museos nacionales son gratis para menores de 26 UE)', it: 'Applica sconti studenti / under 26 ove disponibili (i musei nazionali sono gratuiti per gli under 26 residenti UE)', de: 'Studenten-/Unter-26-Rabatte anwenden, wo verfügbar (nationale Museen sind für EU-Bürger unter 26 kostenlos)' },
    '🆓 Free activities only': { fr: '🆓 Activités gratuites uniquement', es: '🆓 Solo actividades gratis', it: '🆓 Solo attività gratuite', de: '🆓 Nur kostenlose Aktivitäten' },
    'Only suggest activities that cost nothing (parks, monuments, viewpoints, free museums…). Restaurants are not affected — your food budget still applies.': { fr: 'Ne proposer que les activités totalement gratuites (parcs, monuments, points de vue, musées gratuits…). N\'affecte pas les restaurants — ton budget nourriture reste appliqué.', es: 'Sugerir solo actividades totalmente gratuitas (parques, monumentos, miradores, museos gratis…). No afecta a los restaurantes — tu presupuesto de comida sigue aplicándose.', it: 'Suggerisci solo attività completamente gratuite (parchi, monumenti, punti panoramici, musei gratuiti…). Non riguarda i ristoranti — il tuo budget cibo rimane valido.', de: 'Nur komplett kostenlose Aktivitäten vorschlagen (Parks, Denkmäler, Aussichtspunkte, kostenlose Museen…). Restaurants sind nicht betroffen — dein Essensbudget gilt weiter.' },
    'Under 26 EU': { fr: '-26 ans UE', es: 'Menores de 26 UE', it: 'Under 26 UE', de: 'Unter 26 EU' },
    'Student price': { fr: 'Tarif étudiant', es: 'Precio estudiante', it: 'Prezzo studenti', de: 'Studentenpreis' },
    'Student menu': { fr: 'Menu étudiant', es: 'Menú estudiante', it: 'Menu studenti', de: 'Studentenmenü' },
    'Free': { fr: 'Gratuit', es: 'Gratis', it: 'Gratuito', de: 'Kostenlos' },
    'Per person': { fr: 'Par personne', es: 'Por persona', it: 'A persona', de: 'Pro Person' },
    'Average': { fr: 'Moyenne', es: 'Promedio', it: 'Media', de: 'Durchschnitt' },

    '__leave_by_stop__': {
      _pattern: /^Leave by (\d{2}:\d{2}) for your next stop$/,
      _template: { fr: 'Partir avant $1 pour la prochaine étape', es: 'Salir antes de las $1 para tu próxima parada', it: 'Partire entro le $1 per la prossima tappa', de: 'Vor $1 Uhr zur nächsten Station aufbrechen' }
    },
    // ─── Added by i18n audit pass (user-facing pages) ───
    'AFYA — All for Your Activities': { fr: 'AFYA — Tout pour vos activités', es: 'AFYA — Todo para tus actividades', it: 'AFYA — Tutto per le tue attività', de: 'AFYA — Alles für Ihre Aktivitäten' },
    'Sign in to write reviews and save your trips.': { fr: 'Connecte-toi pour écrire des avis et sauvegarder tes voyages.', es: 'Inicia sesión para escribir reseñas y guardar tus viajes.', it: 'Accedi per scrivere recensioni e salvare i tuoi viaggi.', de: 'Melde dich an, um Bewertungen zu schreiben und Reisen zu speichern.' },
    'Forgot your': { fr: 'Mot de passe', es: '¿Olvidaste tu', it: 'Hai dimenticato la', de: 'Passwort' },
    'password': { fr: 'oublié ?', es: 'contraseña?', it: 'password?', de: 'vergessen?' },
    "Enter your email and we'll send you a reset link.": { fr: "Entre ton email, nous t'envoyons un lien de réinitialisation.", es: 'Introduce tu email y te enviamos un enlace de restablecimiento.', it: 'Inserisci la tua email e ti invieremo un link di reset.', de: 'Gib deine E-Mail ein und wir senden dir einen Reset-Link.' },
    '← Back to sign in': { fr: '← Retour à la connexion', es: '← Volver al inicio de sesión', it: "← Torna all'accesso", de: '← Zurück zur Anmeldung' },
    "Don't have an account?": { fr: 'Pas encore de compte ?', es: '¿No tienes cuenta?', it: 'Non hai un account?', de: 'Noch kein Konto?' },
    'Sign up': { fr: 'Créer un compte', es: 'Registrarse', it: 'Registrati', de: 'Registrieren' },
    'Share your': { fr: 'Partage ton', es: 'Comparte tu', it: 'Condividi la tua', de: 'Teile deine' },
    'experience': { fr: 'expérience', es: 'experiencia', it: 'esperienza', de: 'Erfahrung' },
    'Your honest review helps others discover the best activities.': { fr: 'Ton avis honnête aide les autres à découvrir les meilleures activités.', es: 'Tu reseña honesta ayuda a otros a descubrir las mejores actividades.', it: 'La tua recensione onesta aiuta altri a scoprire le migliori attività.', de: 'Deine ehrliche Bewertung hilft anderen, die besten Aktivitäten zu entdecken.' },
    '👫 Friends': { fr: '👫 Amis', es: '👫 Amigos', it: '👫 Amici', de: '👫 Freunde' },
    '❤️ Couple': { fr: '❤️ Couple', es: '❤️ Pareja', it: '❤️ Coppia', de: '❤️ Paar' },
    '❤️ Couples': { fr: '❤️ Couples', es: '❤️ Parejas', it: '❤️ Coppie', de: '❤️ Paare' },
    '🏠 Family': { fr: '🏠 Famille', es: '🏠 Familia', it: '🏠 Famiglia', de: '🏠 Familie' },
    '💼 Business': { fr: '💼 Affaires', es: '💼 Negocios', it: '💼 Lavoro', de: '💼 Geschäft' },
    '🎒 Solo': { fr: '🎒 Solo', es: '🎒 Solo', it: '🎒 Solo', de: '🎒 Allein' },
    'One day or a full week — AFYA plans every moment with departure times and syncs to your calendar.': { fr: 'Un jour ou une semaine entière — AFYA planifie chaque moment avec les horaires de départ et synchronise avec ton agenda.', es: 'Un día o una semana entera — AFYA planifica cada momento con horarios de salida y sincroniza con tu calendario.', it: 'Un giorno o una settimana intera — AFYA pianifica ogni momento con gli orari di partenza e sincronizza con il tuo calendario.', de: 'Ein Tag oder eine ganze Woche — AFYA plant jeden Moment mit Abfahrtszeiten und synchronisiert mit deinem Kalender.' },
    'Build your perfect': { fr: 'Construis ton', es: 'Construye tu', it: 'Costruisci il tuo', de: 'Erstelle deinen perfekten' },
    'Plan your day or your trip with AI, discover activities reviewed by a community of real travellers, and sync everything to your calendar.': { fr: "Planifie ta journée ou ton séjour avec l'IA, découvre les activités notées par une communauté de vrais voyageurs, et synchronise tout avec ton agenda.", es: 'Planifica tu día o tu viaje con IA, descubre actividades reseñadas por una comunidad de viajeros reales y sincroniza todo con tu calendario.', it: "Pianifica la tua giornata o il tuo viaggio con l'IA, scopri attività recensite da una comunità di veri viaggiatori e sincronizza tutto con il tuo calendario.", de: 'Plane deinen Tag oder deine Reise mit KI, entdecke Aktivitäten, die von echten Reisenden bewertet wurden, und synchronisiere alles mit deinem Kalender.' },
    'AI-powered day planning with real community reviews.': { fr: 'Planification IA avec de vrais avis de la communauté.', es: 'Planificación con IA y reseñas reales de la comunidad.', it: 'Pianificazione con IA e recensioni reali della community.', de: 'KI-Tagesplanung mit echten Community-Bewertungen.' },
    'Thousands of verified reviews from AFYA users and Google Maps.': { fr: "Des milliers d'avis vérifiés par les utilisateurs AFYA et Google Maps.", es: 'Miles de reseñas verificadas de usuarios AFYA y Google Maps.', it: 'Migliaia di recensioni verificate dagli utenti AFYA e Google Maps.', de: 'Tausende verifizierte Bewertungen von AFYA-Nutzern und Google Maps.' },
    "Every activity syncs to your phone's calendar with departure reminders.": { fr: "Chaque activité se synchronise avec l'agenda de ton téléphone avec rappels de départ.", es: 'Cada actividad se sincroniza con el calendario de tu teléfono con recordatorios de salida.', it: 'Ogni attività si sincronizza con il calendario del tuo telefono con promemoria di partenza.', de: 'Jede Aktivität synchronisiert sich mit deinem Telefon-Kalender mit Abfahrtserinnerungen.' },
    'from approved AFYA user reviews.': { fr: "à partir d'avis utilisateurs AFYA approuvés.", es: 'de reseñas aprobadas de usuarios AFYA.', it: 'da recensioni approvate di utenti AFYA.', de: 'aus genehmigten AFYA-Nutzerbewertungen.' },
    'The rating and reviews count are': { fr: "La note et le nombre d'avis sont", es: 'La calificación y el número de reseñas se', it: 'La valutazione e il numero di recensioni sono', de: 'Die Bewertung und Anzahl der Bewertungen werden' },
    'automatically calculated': { fr: 'calculés automatiquement', es: 'calculan automáticamente', it: 'calcolati automaticamente', de: 'automatisch berechnet' },
    '© 2026 AFYA — All for Your Activities': { fr: '© 2026 AFYA — Tout pour vos activités', es: '© 2026 AFYA — Todo para tus actividades', it: '© 2026 AFYA — Tutto per le tue attività', de: '© 2026 AFYA — Alles für Ihre Aktivitäten' },
    '← Back to home': { fr: "← Retour à l'accueil", es: '← Volver al inicio', it: '← Torna alla home', de: '← Zurück zur Startseite' },
    '← Back to AFYA': { fr: '← Retour sur AFYA', es: '← Volver a AFYA', it: '← Torna ad AFYA', de: '← Zurück zu AFYA' },
    "Let's": { fr: 'On se', es: '¡Pongámonos', it: 'Mettiamoci', de: 'Lass uns' },
    "Questions, feedback, partnership opportunities — we'd love to hear from you. We reply within 48 hours.": { fr: 'Questions, retours, opportunités de partenariat — on adore vous lire. Nous répondons sous 48 h.', es: 'Preguntas, comentarios, oportunidades de colaboración — nos encantaría saber de ti. Respondemos en 48 h.', it: 'Domande, feedback, opportunità di partnership — ci piacerebbe sentirti. Rispondiamo entro 48 ore.', de: 'Fragen, Feedback, Partnerschaften — wir hören gerne von dir. Wir antworten innerhalb von 48 Std.' },
    "We'll get back to you within 48 hours.": { fr: 'Nous vous répondrons sous 48 h.', es: 'Te responderemos en 48 horas.', it: 'Ti risponderemo entro 48 ore.', de: 'Wir melden uns innerhalb von 48 Stunden.' },
    'Search a city…': { fr: 'Rechercher une ville…', es: 'Buscar una ciudad…', it: 'Cerca una città…', de: 'Stadt suchen…' },
    'Relaxed — 3–4 acts': { fr: 'Détendu — 3–4 activités', es: 'Relajado — 3–4 actividades', it: 'Rilassato — 3–4 attività', de: 'Entspannt — 3–4 Aktivitäten' },
    'Balanced — 5–6 acts': { fr: 'Équilibré — 5–6 activités', es: 'Equilibrado — 5–6 actividades', it: 'Bilanciato — 5–6 attività', de: 'Ausgewogen — 5–6 Aktivitäten' },
    'Packed — 7+ acts': { fr: 'Chargé — 7+ activités', es: 'Lleno — 7+ actividades', it: 'Intenso — 7+ attività', de: 'Voll — 7+ Aktivitäten' },
    'Under 500m': { fr: 'Moins de 500 m', es: 'Menos de 500 m', it: 'Meno di 500 m', de: 'Unter 500 m' },
    'Under 1km': { fr: 'Moins de 1 km', es: 'Menos de 1 km', it: 'Meno di 1 km', de: 'Unter 1 km' },
    'Under 3km': { fr: 'Moins de 3 km', es: 'Menos de 3 km', it: 'Meno di 3 km', de: 'Unter 3 km' },
    'Under 5km': { fr: 'Moins de 5 km', es: 'Menos de 5 km', it: 'Meno di 5 km', de: 'Unter 5 km' },
    '📍 Starting address (optional)': { fr: '📍 Adresse de départ (optionnel)', es: '📍 Dirección de salida (opcional)', it: '📍 Indirizzo di partenza (opzionale)', de: '📍 Startadresse (optional)' },
    '📍 Exact address (optional)': { fr: '📍 Adresse exacte (optionnel)', es: '📍 Dirección exacta (opcional)', it: '📍 Indirizzo esatto (opzionale)', de: '📍 Genaue Adresse (optional)' },
    'Use my current GPS location': { fr: 'Utiliser ma position GPS actuelle', es: 'Usar mi ubicación GPS actual', it: 'Usa la mia posizione GPS attuale', de: 'Meinen aktuellen GPS-Standort verwenden' },
    'Save as my home address': { fr: 'Enregistrer comme adresse personnelle', es: 'Guardar como mi dirección', it: 'Salva come il mio indirizzo', de: 'Als meine Heimadresse speichern' },
    'Start from my home address': { fr: 'Partir de mon adresse personnelle', es: 'Empezar desde mi dirección', it: 'Parti dal mio indirizzo', de: 'Von meiner Heimadresse starten' },
    'e.g. 12 rue de Rivoli, 75001 Paris — leave empty to use city centre': { fr: 'ex. 12 rue de Rivoli, 75001 Paris — laisser vide pour partir du centre-ville', es: 'ej. 12 rue de Rivoli, 75001 París — déjalo vacío para usar el centro', it: 'es. 12 rue de Rivoli, 75001 Parigi — lascia vuoto per il centro città', de: 'z. B. 12 rue de Rivoli, 75001 Paris — leer lassen für Stadtzentrum' },
    'Activity — AFYA': { fr: 'Activité — AFYA', es: 'Actividad — AFYA', it: 'Attività — AFYA', de: 'Aktivität — AFYA' },
    'Restaurant — AFYA': { fr: 'Restaurant — AFYA', es: 'Restaurante — AFYA', it: 'Ristorante — AFYA', de: 'Restaurant — AFYA' },
    'Loading activity details…': { fr: "Chargement des détails de l'activité…", es: 'Cargando detalles de la actividad…', it: "Caricamento dei dettagli dell'attività…", de: 'Aktivitätsdetails werden geladen…' },
    'Loading restaurant details…': { fr: 'Chargement des détails du restaurant…', es: 'Cargando detalles del restaurante…', it: 'Caricamento dei dettagli del ristorante…', de: 'Restaurantdetails werden geladen…' },
    'Contact — AFYA': { fr: 'Contact — AFYA', es: 'Contacto — AFYA', it: 'Contatti — AFYA', de: 'Kontakt — AFYA' },
    'My Space — AFYA': { fr: 'Mon espace — AFYA', es: 'Mi espacio — AFYA', it: 'Il mio spazio — AFYA', de: 'Mein Bereich — AFYA' },
    'My Space →': { fr: 'Mon espace →', es: 'Mi espacio →', it: 'Il mio spazio →', de: 'Mein Bereich →' },
    'Settings — AFYA': { fr: 'Paramètres — AFYA', es: 'Configuración — AFYA', it: 'Impostazioni — AFYA', de: 'Einstellungen — AFYA' },
    'Program — AFYA': { fr: 'Programme — AFYA', es: 'Programa — AFYA', it: 'Programma — AFYA', de: 'Programm — AFYA' },
    'Reset Password — AFYA': { fr: 'Réinitialiser le mot de passe — AFYA', es: 'Restablecer contraseña — AFYA', it: 'Reimposta password — AFYA', de: 'Passwort zurücksetzen — AFYA' },
    'Reset Password': { fr: 'Réinitialiser le mot de passe', es: 'Restablecer contraseña', it: 'Reimposta password', de: 'Passwort zurücksetzen' },
    "Enter a strong password below. Make sure it's at least 6 characters.": { fr: 'Choisissez un mot de passe solide. Il doit faire au moins 6 caractères.', es: 'Elige una contraseña fuerte. Debe tener al menos 6 caracteres.', it: 'Scegli una password forte. Deve essere di almeno 6 caratteri.', de: 'Wähle ein starkes Passwort. Mindestens 6 Zeichen.' },
    'new password': { fr: 'nouveau mot de passe', es: 'nueva contraseña', it: 'nuova password', de: 'neues Passwort' },
    'Confirm password': { fr: 'Confirmer le mot de passe', es: 'Confirmar contraseña', it: 'Conferma password', de: 'Passwort bestätigen' },
    'At least 6 characters': { fr: 'Au moins 6 caractères', es: 'Al menos 6 caracteres', it: 'Almeno 6 caratteri', de: 'Mindestens 6 Zeichen' },
    'Type it again': { fr: 'Retape-le', es: 'Escríbelo de nuevo', it: 'Riscrivilo', de: 'Erneut eingeben' },
    'Loading your space…': { fr: 'Chargement de ton espace…', es: 'Cargando tu espacio…', it: 'Caricamento del tuo spazio…', de: 'Dein Bereich wird geladen…' },
    'Loading your settings…': { fr: 'Chargement de tes paramètres…', es: 'Cargando tu configuración…', it: 'Caricamento delle tue impostazioni…', de: 'Deine Einstellungen werden geladen…' },
    'Loading your program…': { fr: 'Chargement de ton programme…', es: 'Cargando tu programa…', it: 'Caricamento del tuo programma…', de: 'Dein Programm wird geladen…' },
    'Your Day in': { fr: 'Ta journée à', es: 'Tu día en', it: 'La tua giornata a', de: 'Dein Tag in' },
    'Your profile and avatar': { fr: 'Ton profil et ton avatar', es: 'Tu perfil y avatar', it: 'Il tuo profilo e avatar', de: 'Dein Profil und Avatar' },
    'Your wishlist and programs': { fr: 'Ta wishlist et tes programmes', es: 'Tu lista de deseos y programas', it: 'La tua wishlist e i tuoi programmi', de: 'Deine Wunschliste und Programme' },
    'Your notification history': { fr: "L'historique de tes notifications", es: 'Tu historial de notificaciones', it: 'La tua cronologia notifiche', de: 'Dein Benachrichtigungsverlauf' },
    'All your reviews and replies': { fr: 'Tous tes avis et réponses', es: 'Todas tus reseñas y respuestas', it: 'Tutte le tue recensioni e risposte', de: 'Alle deine Bewertungen und Antworten' },
    'Dark mode': { fr: 'Mode sombre', es: 'Modo oscuro', it: 'Modalità scura', de: 'Dunkelmodus' },
    'Delete your account?': { fr: 'Supprimer votre compte ?', es: '¿Eliminar tu cuenta?', it: 'Eliminare il tuo account?', de: 'Konto löschen?' },
    'Delete forever': { fr: 'Supprimer définitivement', es: 'Eliminar para siempre', it: 'Elimina per sempre', de: 'Dauerhaft löschen' },
    'This action is permanent and cannot be undone.': { fr: 'Cette action est permanente et irréversible.', es: 'Esta acción es permanente e irreversible.', it: 'Questa azione è permanente e irreversibile.', de: 'Diese Aktion ist dauerhaft und kann nicht rückgängig gemacht werden.' },
    'This action is': { fr: 'Cette action est', es: 'Esta acción es', it: 'Questa azione è', de: 'Diese Aktion ist' },
    'This action is permanent.': { fr: 'Cette action est permanente.', es: 'Esta acción es permanente.', it: 'Questa azione è permanente.', de: 'Diese Aktion ist dauerhaft.' },
    'permanent and cannot be undone': { fr: 'permanente et irréversible', es: 'permanente e irreversible', it: 'permanente e irreversibile', de: 'dauerhaft und nicht rückgängig zu machen' },
    '. All your data will be deleted:': { fr: '. Toutes vos données seront supprimées :', es: '. Todos tus datos se eliminarán:', it: '. Tutti i tuoi dati saranno eliminati:', de: '. Alle deine Daten werden gelöscht:' },
    'to confirm:': { fr: 'pour confirmer :', es: 'para confirmar:', it: 'per confermare:', de: 'zur Bestätigung:' },
    'from the sidebar.': { fr: 'depuis le menu latéral.', es: 'desde la barra lateral.', it: 'dalla barra laterale.', de: 'aus der Seitenleiste.' },
    'Choose a': { fr: 'Choisis un', es: 'Elige un', it: 'Scegli un', de: 'Wähle einen' },
    'Tell us about your experience…': { fr: 'Raconte ton expérience…', es: 'Cuéntanos tu experiencia…', it: 'Raccontaci la tua esperienza…', de: 'Erzähl uns von deiner Erfahrung…' },
    '🌍 Select language': { fr: '🌍 Choisir la langue', es: '🌍 Elegir idioma', it: '🌍 Seleziona lingua', de: '🌍 Sprache wählen' },
    'Open menu': { fr: 'Ouvrir le menu', es: 'Abrir menú', it: 'Apri menu', de: 'Menü öffnen' },
    'Price Max ($)': { fr: 'Prix max ($)', es: 'Precio máx ($)', it: 'Prezzo max ($)', de: 'Max-Preis ($)' },
    'Price Min ($)': { fr: 'Prix min ($)', es: 'Precio mín ($)', it: 'Prezzo min ($)', de: 'Min-Preis ($)' },
    'Price max ($)': { fr: 'Prix max ($)', es: 'Precio máx ($)', it: 'Prezzo max ($)', de: 'Max-Preis ($)' },
    'Price min ($)': { fr: 'Prix min ($)', es: 'Precio mín ($)', it: 'Prezzo min ($)', de: 'Min-Preis ($)' },
    'Price ($)': { fr: 'Prix ($)', es: 'Precio ($)', it: 'Prezzo ($)', de: 'Preis ($)' },
    'Budget ($)': { fr: 'Budget ($)', es: 'Presupuesto ($)', it: 'Budget ($)', de: 'Budget ($)' },
    'Max per night ($)': { fr: 'Max par nuit ($)', es: 'Máx por noche ($)', it: 'Max per notte ($)', de: 'Max pro Nacht ($)' },
    '3★+': { fr: '3★+', es: '3★+', it: '3★+', de: '3★+' },
    '4★+': { fr: '4★+', es: '4★+', it: '4★+', de: '4★+' },
    '4.5★+': { fr: '4,5★+', es: '4,5★+', it: '4,5★+', de: '4,5★+' },
    '💰 ↑': { fr: '💰 ↑', es: '💰 ↑', it: '💰 ↑', de: '💰 ↑' },
    '💰 ↓': { fr: '💰 ↓', es: '💰 ↓', it: '💰 ↓', de: '💰 ↓' },
    '⭐ Top': { fr: '⭐ Top', es: '⭐ Top', it: '⭐ Top', de: '⭐ Top' },
    '📍 Near': { fr: '📍 Proche', es: '📍 Cerca', it: '📍 Vicino', de: '📍 Nah' },
    '💬 Most': { fr: '💬 Plus', es: '💬 Más', it: '💬 Più', de: '💬 Meisten' },
    'Showing 9 restaurants': { fr: 'Affichage de 9 restaurants', es: 'Mostrando 9 restaurantes', it: '9 ristoranti visualizzati', de: '9 Restaurants angezeigt' },
    '— nights': { fr: '— nuits', es: '— noches', it: '— notti', de: '— Nächte' },
    'Start date': { fr: 'Date de début', es: 'Fecha de inicio', it: 'Data di inizio', de: 'Startdatum' },
    'End date': { fr: 'Date de fin', es: 'Fecha de fin', it: 'Data di fine', de: 'Enddatum' },
    'Now': { fr: 'Maintenant', es: 'Ahora', it: 'Ora', de: 'Jetzt' },
    'Spanish': { fr: 'Espagnole', es: 'Española', it: 'Spagnola', de: 'Spanisch' },
    'Mexican': { fr: 'Mexicaine', es: 'Mexicana', it: 'Messicana', de: 'Mexikanisch' },
    'Greek': { fr: 'Grecque', es: 'Griega', it: 'Greca', de: 'Griechisch' },
    'Korean': { fr: 'Coréenne', es: 'Coreana', it: 'Coreana', de: 'Koreanisch' },
    'Thai': { fr: 'Thaïe', es: 'Tailandesa', it: 'Tailandese', de: 'Thai' },
    'Vietnamese': { fr: 'Vietnamienne', es: 'Vietnamita', it: 'Vietnamita', de: 'Vietnamesisch' },
    'Indian': { fr: 'Indienne', es: 'India', it: 'Indiana', de: 'Indisch' },
    '✏️ Write a Review': { fr: '✏️ Écrire un avis', es: '✏️ Escribir una reseña', it: '✏️ Scrivi una recensione', de: '✏️ Bewertung schreiben' },
    'Edit program': { fr: 'Modifier le programme', es: 'Editar programa', it: 'Modifica programma', de: 'Programm bearbeiten' },
    'Edit item': { fr: "Modifier l'élément", es: 'Editar elemento', it: 'Modifica elemento', de: 'Element bearbeiten' },
    'Notes': { fr: 'Notes', es: 'Notas', it: 'Note', de: 'Notizen' },
    'Time': { fr: 'Heure', es: 'Hora', it: 'Ora', de: 'Uhrzeit' },
    'Status': { fr: 'Statut', es: 'Estado', it: 'Stato', de: 'Status' },
    'Status:': { fr: 'Statut :', es: 'Estado:', it: 'Stato:', de: 'Status:' },
    'Type': { fr: 'Type', es: 'Tipo', it: 'Tipo', de: 'Typ' },
    'Type:': { fr: 'Type :', es: 'Tipo:', it: 'Tipo:', de: 'Typ:' },
    'Reviews Moderation — AFYA Admin': { fr: 'Modération des avis — AFYA Admin', es: 'Moderación de reseñas — AFYA Admin', it: 'Moderazione recensioni — AFYA Admin', de: 'Bewertungs-Moderation — AFYA Admin' },
    'Avatars Preview — AFYA': { fr: 'Aperçu des avatars — AFYA', es: 'Vista previa de avatares — AFYA', it: 'Anteprima avatar — AFYA', de: 'Avatar-Vorschau — AFYA' },
    'Avatars': { fr: 'Avatars', es: 'Avatares', it: 'Avatar', de: 'Avatare' },
    'The 80': { fr: 'Les 80', es: 'Los 80', it: 'Gli 80', de: 'Die 80' },
    'Loading avatars...': { fr: 'Chargement des avatars…', es: 'Cargando avatares…', it: 'Caricamento degli avatar…', de: 'Avatare werden geladen…' },
    'Click any avatar to see its ID': { fr: 'Clique sur un avatar pour voir son ID', es: 'Haz clic en un avatar para ver su ID', it: 'Clicca su un avatar per vedere il suo ID', de: 'Klicke auf einen Avatar, um die ID zu sehen' },
    'Powered by DiceBear — high quality, professional, and diverse. Click any avatar to select.': { fr: 'Propulsé par DiceBear — haute qualité, professionnel et varié. Clique sur un avatar pour le sélectionner.', es: 'Powered by DiceBear — alta calidad, profesional y diverso. Haz clic en un avatar para seleccionarlo.', it: 'Powered by DiceBear — alta qualità, professionale e vario. Clicca su un avatar per selezionarlo.', de: 'Powered by DiceBear — hochwertig, professionell und vielfältig. Klicke auf einen Avatar zum Auswählen.' },
    'Choose photo': { fr: 'Choisir une photo', es: 'Elegir foto', it: 'Scegli foto', de: 'Foto wählen' },
    'JPG, PNG or WebP. Max 5MB.': { fr: 'JPG, PNG ou WebP. Max 5 Mo.', es: 'JPG, PNG o WebP. Máx 5 MB.', it: 'JPG, PNG o WebP. Max 5 MB.', de: 'JPG, PNG oder WebP. Max 5 MB.' },

    // ─── Added by i18n audit pass (admin pages) ───
    '(0 = Free)': { fr: '(0 = Gratuit)', es: '(0 = Gratis)', it: '(0 = Gratuito)', de: '(0 = Kostenlos)' },
    '(GPS optional)': { fr: '(GPS optionnel)', es: '(GPS opcional)', it: '(GPS opzionale)', de: '(GPS optional)' },
    '(optional)': { fr: '(optionnel)', es: '(opcional)', it: '(opzionale)', de: '(optional)' },
    '(why are you suggesting this?)': { fr: '(pourquoi proposes-tu ça ?)', es: '(¿por qué lo sugieres?)', it: '(perché lo stai suggerendo?)', de: '(warum schlägst du das vor?)' },
    'AFYA Admin — Users': { fr: 'AFYA Admin — Utilisateurs', es: 'AFYA Admin — Usuarios', it: 'AFYA Admin — Utenti', de: 'AFYA Admin — Benutzer' },
    'Action': { fr: 'Action', es: 'Acción', it: 'Azione', de: 'Aktion' },
    'Actions': { fr: 'Actions', es: 'Acciones', it: 'Azioni', de: 'Aktionen' },
    'Active Reports': { fr: 'Signalements actifs', es: 'Reportes activos', it: 'Segnalazioni attive', de: 'Aktive Meldungen' },
    'Activities — AFYA Admin': { fr: 'Activités — AFYA Admin', es: 'Actividades — AFYA Admin', it: 'Attività — AFYA Admin', de: 'Aktivitäten — AFYA Admin' },
    'Activity': { fr: 'Activité', es: 'Actividad', it: 'Attività', de: 'Aktivität' },
    'Actor:': { fr: 'Acteur :', es: 'Autor:', it: 'Autore:', de: 'Akteur:' },
    'Add Activity': { fr: 'Ajouter une activité', es: 'Añadir actividad', it: 'Aggiungi attività', de: 'Aktivität hinzufügen' },
    'Add Restaurant': { fr: 'Ajouter un restaurant', es: 'Añadir restaurante', it: 'Aggiungi ristorante', de: 'Restaurant hinzufügen' },
    'Add a new': { fr: 'Ajouter un nouveau', es: 'Añadir nuevo', it: 'Aggiungi nuovo', de: 'Neu hinzufügen' },
    'Add a note (optional)...': { fr: 'Ajouter une note (optionnel)…', es: 'Añadir una nota (opcional)…', it: 'Aggiungi una nota (opzionale)…', de: 'Notiz hinzufügen (optional)…' },
    'Add a note...': { fr: 'Ajouter une note…', es: 'Añadir una nota…', it: 'Aggiungi una nota…', de: 'Notiz hinzufügen…' },
    'Admin Dashboard — AFYA': { fr: 'Tableau de bord Admin — AFYA', es: 'Panel de administración — AFYA', it: 'Pannello Admin — AFYA', de: 'Admin-Dashboard — AFYA' },
    'Admin panel ready.': { fr: 'Panneau admin prêt.', es: 'Panel admin listo.', it: 'Pannello admin pronto.', de: 'Admin-Panel bereit.' },
    'Administrator': { fr: 'Administrateur', es: 'Administrador', it: 'Amministratore', de: 'Administrator' },
    'Admins': { fr: 'Admins', es: 'Admins', it: 'Admin', de: 'Admins' },
    'All actors': { fr: 'Tous les acteurs', es: 'Todos los autores', it: 'Tutti gli autori', de: 'Alle Akteure' },
    'All tags': { fr: 'Tous les tags', es: 'Todas las etiquetas', it: 'Tutti i tag', de: 'Alle Tags' },
    'All time': { fr: 'Depuis toujours', es: 'Siempre', it: 'Sempre', de: 'Immer' },
    'Approved': { fr: 'Approuvé', es: 'Aprobado', it: 'Approvato', de: 'Genehmigt' },
    'Archived': { fr: 'Archivé', es: 'Archivado', it: 'Archiviato', de: 'Archiviert' },
    'Are you sure?': { fr: 'Es-tu sûr ?', es: '¿Estás seguro?', it: 'Sei sicuro?', de: 'Bist du sicher?' },
    'Audit Log': { fr: "Journal d'audit", es: 'Registro de auditoría', it: 'Log di audit', de: 'Audit-Log' },
    'Background color': { fr: 'Couleur de fond', es: 'Color de fondo', it: 'Colore di sfondo', de: 'Hintergrundfarbe' },
    'Brief description of the place...': { fr: 'Description courte du lieu…', es: 'Descripción breve del lugar…', it: 'Descrizione breve del luogo…', de: 'Kurze Beschreibung des Ortes…' },
    'Category:': { fr: 'Catégorie :', es: 'Categoría:', it: 'Categoria:', de: 'Kategorie:' },
    'Center': { fr: 'Centre', es: 'Centro', it: 'Centro', de: 'Zentrum' },
    'Choose...': { fr: 'Choisir…', es: 'Elegir…', it: 'Scegli…', de: 'Wählen…' },
    'City *': { fr: 'Ville *', es: 'Ciudad *', it: 'Città *', de: 'Stadt *' },
    'Click "Add Activity" to create your first entry.': { fr: 'Clique sur « Ajouter une activité » pour créer ta première entrée.', es: 'Haz clic en "Añadir actividad" para crear tu primera entrada.', it: 'Clicca su "Aggiungi attività" per creare la prima voce.', de: 'Klicke auf „Aktivität hinzufügen", um deinen ersten Eintrag zu erstellen.' },
    'Click "Add Restaurant" to create your first entry.': { fr: 'Clique sur « Ajouter un restaurant » pour créer ta première entrée.', es: 'Haz clic en "Añadir restaurante" para crear tu primera entrada.', it: 'Clicca su "Aggiungi ristorante" per creare la prima voce.', de: 'Klicke auf „Restaurant hinzufügen", um deinen ersten Eintrag zu erstellen.' },
    'Contact Messages — AFYA Admin': { fr: 'Messages de contact — AFYA Admin', es: 'Mensajes de contacto — AFYA Admin', it: 'Messaggi di contatto — AFYA Admin', de: 'Kontaktnachrichten — AFYA Admin' },
    'Content Management': { fr: 'Gestion du contenu', es: 'Gestión de contenido', it: 'Gestione contenuti', de: 'Content-Management' },
    'Country': { fr: 'Pays', es: 'País', it: 'Paese', de: 'Land' },
    'Create new entry': { fr: 'Créer une nouvelle entrée', es: 'Crear nueva entrada', it: 'Crea nuova voce', de: 'Neuen Eintrag erstellen' },
    'Cuisine *': { fr: 'Cuisine *', es: 'Cocina *', it: 'Cucina *', de: 'Küche *' },
    'Description': { fr: 'Description', es: 'Descripción', it: 'Descrizione', de: 'Beschreibung' },
    'Dismissed': { fr: 'Rejeté', es: 'Descartado', it: 'Respinto', de: 'Verworfen' },
    'Distance (km)': { fr: 'Distance (km)', es: 'Distancia (km)', it: 'Distanza (km)', de: 'Entfernung (km)' },
    'Emoji': { fr: 'Emoji', es: 'Emoji', it: 'Emoji', de: 'Emoji' },
    'Featured': { fr: 'À la une', es: 'Destacado', it: 'In evidenza', de: 'Hervorgehoben' },
    'Fill in the information below.': { fr: 'Remplis les informations ci-dessous.', es: 'Rellena la información a continuación.', it: 'Compila le informazioni qui sotto.', de: 'Fülle die Informationen unten aus.' },
    'History': { fr: 'Historique', es: 'Historial', it: 'Cronologia', de: 'Verlauf' },
    'History — AFYA Admin': { fr: 'Historique — AFYA Admin', es: 'Historial — AFYA Admin', it: 'Cronologia — AFYA Admin', de: 'Verlauf — AFYA Admin' },
    'Last 24 hours': { fr: 'Dernières 24 h', es: 'Últimas 24 h', it: 'Ultime 24 ore', de: 'Letzte 24 Stunden' },
    'Last 30 days': { fr: '30 derniers jours', es: 'Últimos 30 días', it: 'Ultimi 30 giorni', de: 'Letzte 30 Tage' },
    'Last 7 days': { fr: '7 derniers jours', es: 'Últimos 7 días', it: 'Ultimi 7 giorni', de: 'Letzte 7 Tage' },
    'Latitude': { fr: 'Latitude', es: 'Latitud', it: 'Latitudine', de: 'Breitengrad' },
    'Link': { fr: 'Lien', es: 'Enlace', it: 'Link', de: 'Link' },
    'Live data': { fr: 'Données en direct', es: 'Datos en vivo', it: 'Dati in tempo reale', de: 'Live-Daten' },
    'Loading activities...': { fr: 'Chargement des activités…', es: 'Cargando actividades…', it: 'Caricamento attività…', de: 'Aktivitäten werden geladen…' },
    'Loading admin panel...': { fr: 'Chargement du panneau admin…', es: 'Cargando panel admin…', it: 'Caricamento pannello admin…', de: 'Admin-Panel wird geladen…' },
    'Loading history…': { fr: "Chargement de l'historique…", es: 'Cargando el historial…', it: 'Caricamento cronologia…', de: 'Verlauf wird geladen…' },
    'Loading reports…': { fr: 'Chargement des signalements…', es: 'Cargando reportes…', it: 'Caricamento segnalazioni…', de: 'Meldungen werden geladen…' },
    'Loading restaurants...': { fr: 'Chargement des restaurants…', es: 'Cargando restaurantes…', it: 'Caricamento ristoranti…', de: 'Restaurants werden geladen…' },
    'Loading reviews…': { fr: 'Chargement des avis…', es: 'Cargando reseñas…', it: 'Caricamento recensioni…', de: 'Bewertungen werden geladen…' },
    'Loading suggestions…': { fr: 'Chargement des suggestions…', es: 'Cargando sugerencias…', it: 'Caricamento suggerimenti…', de: 'Vorschläge werden geladen…' },
    'Loading users...': { fr: 'Chargement des utilisateurs…', es: 'Cargando usuarios…', it: 'Caricamento utenti…', de: 'Benutzer werden geladen…' },
    'Loading users…': { fr: 'Chargement des utilisateurs…', es: 'Cargando usuarios…', it: 'Caricamento utenti…', de: 'Benutzer werden geladen…' },
    'Longitude': { fr: 'Longitude', es: 'Longitud', it: 'Longitudine', de: 'Längengrad' },
    'Manage': { fr: 'Gérer', es: 'Gestionar', it: 'Gestisci', de: 'Verwalten' },
    'Management': { fr: 'Gestion', es: 'Gestión', it: 'Gestione', de: 'Verwaltung' },
    'Moderate Reviews': { fr: 'Modérer les avis', es: 'Moderar reseñas', it: 'Modera le recensioni', de: 'Bewertungen moderieren' },
    'Moderation': { fr: 'Modération', es: 'Moderación', it: 'Moderazione', de: 'Moderation' },
    'Moderators': { fr: 'Modérateurs', es: 'Moderadores', it: 'Moderatori', de: 'Moderatoren' },
    'Name *': { fr: 'Nom *', es: 'Nombre *', it: 'Nome *', de: 'Name *' },
    'New': { fr: 'Nouveau', es: 'Nuevo', it: 'Nuovo', de: 'Neu' },
    'New (7 days)': { fr: 'Nouveaux (7 jours)', es: 'Nuevos (7 días)', it: 'Nuovi (7 giorni)', de: 'Neu (7 Tage)' },
    'No activities found': { fr: 'Aucune activité trouvée', es: 'No se encontraron actividades', it: 'Nessuna attività trovata', de: 'Keine Aktivitäten gefunden' },
    'No restaurants found': { fr: 'Aucun restaurant trouvé', es: 'No se encontraron restaurantes', it: 'Nessun ristorante trovato', de: 'Keine Restaurants gefunden' },
    'Notes for admin': { fr: "Notes pour l'admin", es: 'Notas para el admin', it: "Note per l'admin", de: 'Notizen für Admin' },
    'Open admin menu': { fr: 'Ouvrir le menu admin', es: 'Abrir menú admin', it: 'Apri menu admin', de: 'Admin-Menü öffnen' },
    'Pending': { fr: 'En attente', es: 'Pendiente', it: 'In attesa', de: 'Ausstehend' },
    'Photo': { fr: 'Photo', es: 'Foto', it: 'Foto', de: 'Foto' },
    'Photo URL': { fr: 'URL de la photo', es: 'URL de la foto', it: 'URL della foto', de: 'Foto-URL' },
    'Postal code': { fr: 'Code postal', es: 'Código postal', it: 'Codice postale', de: 'Postleitzahl' },
    'Price source URL': { fr: 'URL source du prix', es: 'URL fuente del precio', it: 'URL fonte del prezzo', de: 'Preis-Quellen-URL' },
    'Quick': { fr: 'Rapide', es: 'Rápido', it: 'Rapido', de: 'Schnell' },
    'Rating': { fr: 'Note', es: 'Calificación', it: 'Valutazione', de: 'Bewertung' },
    'Read': { fr: 'Lu', es: 'Leído', it: 'Letto', de: 'Gelesen' },
    'Recent': { fr: 'Récent', es: 'Reciente', it: 'Recente', de: 'Kürzlich' },
    'Rejected': { fr: 'Refusé', es: 'Rechazado', it: 'Rifiutato', de: 'Abgelehnt' },
    'Remove': { fr: 'Supprimer', es: 'Eliminar', it: 'Rimuovi', de: 'Entfernen' },
    'Replied': { fr: 'Répondu', es: 'Respondido', it: 'Risposto', de: 'Beantwortet' },
    'Reported': { fr: 'Signalé', es: 'Reportado', it: 'Segnalato', de: 'Gemeldet' },
    'Reports': { fr: 'Signalements', es: 'Reportes', it: 'Segnalazioni', de: 'Meldungen' },
    'Reports — AFYA Admin': { fr: 'Signalements — AFYA Admin', es: 'Reportes — AFYA Admin', it: 'Segnalazioni — AFYA Admin', de: 'Meldungen — AFYA Admin' },
    'Resolved': { fr: 'Résolu', es: 'Resuelto', it: 'Risolto', de: 'Gelöst' },
    'Restaurants — AFYA Admin': { fr: 'Restaurants — AFYA Admin', es: 'Restaurantes — AFYA Admin', it: 'Ristoranti — AFYA Admin', de: 'Restaurants — AFYA Admin' },
    'Review author': { fr: "Auteur de l'avis", es: 'Autor de la reseña', it: 'Autore recensione', de: 'Bewertungsautor' },
    'Review pending submissions': { fr: 'Examiner les soumissions en attente', es: 'Revisar envíos pendientes', it: 'Esamina gli invii in attesa', de: 'Ausstehende Einreichungen prüfen' },
    'Select cuisine...': { fr: 'Choisir une cuisine…', es: 'Elegir cocina…', it: 'Scegli cucina…', de: 'Küche wählen…' },
    'Select tag...': { fr: 'Choisir un tag…', es: 'Elegir etiqueta…', it: 'Scegli tag…', de: 'Tag wählen…' },
    'Show external review icons (🗺️ ⭐ 📋) on the public site': { fr: "Afficher les icônes d'avis externes (🗺️ ⭐ 📋) sur le site public", es: 'Mostrar iconos de reseñas externas (🗺️ ⭐ 📋) en el sitio público', it: 'Mostra icone recensioni esterne (🗺️ ⭐ 📋) sul sito pubblico', de: 'Externe Bewertungs-Icons (🗺️ ⭐ 📋) auf der öffentlichen Seite anzeigen' },
    'Sport': { fr: 'Sport', es: 'Deporte', it: 'Sport', de: 'Sport' },
    'Start managing content': { fr: 'Commencer à gérer le contenu', es: 'Empezar a gestionar contenido', it: 'Inizia a gestire i contenuti', de: 'Content-Verwaltung starten' },
    'Street address': { fr: 'Adresse (rue)', es: 'Dirección', it: 'Indirizzo', de: 'Straßenadresse' },
    'Suggest a new restaurant or activity for AFYA': { fr: 'Suggérer un nouveau restaurant ou une activité pour AFYA', es: 'Sugerir un nuevo restaurante o actividad para AFYA', it: 'Suggerisci un nuovo ristorante o attività per AFYA', de: 'Neues Restaurant oder Aktivität für AFYA vorschlagen' },
    'Suggestions': { fr: 'Suggestions', es: 'Sugerencias', it: 'Suggerimenti', de: 'Vorschläge' },
    'Suggestions — AFYA Admin': { fr: 'Suggestions — AFYA Admin', es: 'Sugerencias — AFYA Admin', it: 'Suggerimenti — AFYA Admin', de: 'Vorschläge — AFYA Admin' },
    'Tag': { fr: 'Tag', es: 'Etiqueta', it: 'Tag', de: 'Tag' },
    'Tag *': { fr: 'Tag *', es: 'Etiqueta *', it: 'Tag *', de: 'Tag *' },
    'This action cannot be undone.': { fr: 'Cette action est irréversible.', es: 'Esta acción no se puede deshacer.', it: 'Questa azione non può essere annullata.', de: 'Diese Aktion kann nicht rückgängig gemacht werden.' },
    'Today': { fr: "Aujourd'hui", es: 'Hoy', it: 'Oggi', de: 'Heute' },
    'Top review quote': { fr: "Citation de l'avis phare", es: 'Cita de la reseña destacada', it: 'Citazione recensione in evidenza', de: 'Zitat der Top-Bewertung' },
    'Total': { fr: 'Total', es: 'Total', it: 'Totale', de: 'Gesamt' },
    'Total Reviews': { fr: 'Total des avis', es: 'Total de reseñas', it: 'Totale recensioni', de: 'Bewertungen insgesamt' },
    'Total users': { fr: 'Total utilisateurs', es: 'Total de usuarios', it: 'Totale utenti', de: 'Benutzer insgesamt' },
    'User': { fr: 'Utilisateur', es: 'Usuario', it: 'Utente', de: 'Benutzer' },
    'Users': { fr: 'Utilisateurs', es: 'Usuarios', it: 'Utenti', de: 'Benutzer' },
    'Website URL': { fr: 'URL du site', es: 'URL del sitio', it: 'URL del sito', de: 'Website-URL' },
    'Welcome,': { fr: 'Bienvenue,', es: 'Bienvenido,', it: 'Benvenuto,', de: 'Willkommen,' },
    'messages': { fr: 'messages', es: 'mensajes', it: 'messaggi', de: 'Nachrichten' },
    'restaurant': { fr: 'restaurant', es: 'restaurante', it: 'ristorante', de: 'Restaurant' },
    '⭐ Reviews': { fr: '⭐ Avis', es: '⭐ Reseñas', it: '⭐ Recensioni', de: '⭐ Bewertungen' },
    '⭐ Trustpilot URL': { fr: '⭐ URL Trustpilot', es: '⭐ URL Trustpilot', it: '⭐ URL Trustpilot', de: '⭐ Trustpilot-URL' },
    '🍽️ Restaurants': { fr: '🍽️ Restaurants', es: '🍽️ Restaurantes', it: '🍽️ Ristoranti', de: '🍽️ Restaurants' },
    '🎯 Activities': { fr: '🎯 Activités', es: '🎯 Actividades', it: '🎯 Attività', de: '🎯 Aktivitäten' },
    '👤 Users': { fr: '👤 Utilisateurs', es: '👤 Usuarios', it: '👤 Utenti', de: '👤 Benutzer' },
    '👥 Users': { fr: '👥 Utilisateurs', es: '👥 Usuarios', it: '👥 Utenti', de: '👥 Benutzer' },
    '💡 New Suggestion': { fr: '💡 Nouvelle suggestion', es: '💡 Nueva sugerencia', it: '💡 Nuovo suggerimento', de: '💡 Neuer Vorschlag' },
    '💡 Suggest': { fr: '💡 Suggérer', es: '💡 Sugerir', it: '💡 Suggerisci', de: '💡 Vorschlagen' },
    '💡 Suggestions': { fr: '💡 Suggestions', es: '💡 Sugerencias', it: '💡 Suggerimenti', de: '💡 Vorschläge' },
    '📊 Rating & Reviews': { fr: '📊 Notes et avis', es: '📊 Calificación y reseñas', it: '📊 Valutazione e recensioni', de: '📊 Bewertungen & Rezensionen' },
    '📋 Tripadvisor URL': { fr: '📋 URL Tripadvisor', es: '📋 URL Tripadvisor', it: '📋 URL Tripadvisor', de: '📋 Tripadvisor-URL' },
    '🔍 Search by name or email...': { fr: '🔍 Rechercher par nom ou email…', es: '🔍 Buscar por nombre o email…', it: '🔍 Cerca per nome o email…', de: '🔍 Nach Name oder E-Mail suchen…' },
    '🔍 Search by name, cuisine, city...': { fr: '🔍 Rechercher par nom, cuisine, ville…', es: '🔍 Buscar por nombre, cocina, ciudad…', it: '🔍 Cerca per nome, cucina, città…', de: '🔍 Nach Name, Küche, Stadt suchen…' },
    '🔍 Search by name, tag, city...': { fr: '🔍 Rechercher par nom, tag, ville…', es: '🔍 Buscar por nombre, etiqueta, ciudad…', it: '🔍 Cerca per nome, tag, città…', de: '🔍 Nach Name, Tag, Stadt suchen…' },
    '🔍 Search in logs...': { fr: '🔍 Rechercher dans les logs…', es: '🔍 Buscar en los logs…', it: '🔍 Cerca nei log…', de: '🔍 In Logs suchen…' },
    '🔍 Search reviews...': { fr: '🔍 Rechercher dans les avis…', es: '🔍 Buscar reseñas…', it: '🔍 Cerca recensioni…', de: '🔍 Bewertungen suchen…' },
    '🔍 Search suggestions...': { fr: '🔍 Rechercher dans les suggestions…', es: '🔍 Buscar sugerencias…', it: '🔍 Cerca suggerimenti…', de: '🔍 Vorschläge suchen…' },
    '🔗 External review platforms (optional)': { fr: "🔗 Plateformes d'avis externes (optionnel)", es: '🔗 Plataformas de reseñas externas (opcional)', it: '🔗 Piattaforme di recensioni esterne (opzionale)', de: '🔗 Externe Bewertungsplattformen (optional)' },
    '🔵 Admins': { fr: '🔵 Admins', es: '🔵 Admins', it: '🔵 Admin', de: '🔵 Admins' },
    '🗺️ Google Maps URL': { fr: '🗺️ URL Google Maps', es: '🗺️ URL Google Maps', it: '🗺️ URL Google Maps', de: '🗺️ Google-Maps-URL' },
    '🚨 Reports': { fr: '🚨 Signalements', es: '🚨 Reportes', it: '🚨 Segnalazioni', de: '🚨 Meldungen' },
    '🟢 Mods': { fr: '🟢 Mods', es: '🟢 Mods', it: '🟢 Mod', de: '🟢 Mods' },
    '🟣 Supers': { fr: '🟣 Supers', es: '🟣 Supers', it: '🟣 Super', de: '🟣 Supers' },

    // ─── Tail of the audit ───
    '(adds a Verified badge)': { fr: '(ajoute un badge Vérifié)', es: '(añade una insignia Verificado)', it: '(aggiunge una badge Verificato)', de: '(fügt ein Verifiziert-Abzeichen hinzu)' },
    '— Select (optional) —': { fr: '— Choisir (optionnel) —', es: '— Elegir (opcional) —', it: '— Seleziona (opzionale) —', de: '— Auswählen (optional) —' },

  };

  // ═══════════════════════════════════════════════════════════
  // 2) ÉTAT INTERNE
  // ═══════════════════════════════════════════════════════════
  
  const SUPPORTED_LANGS = ['en', 'fr', 'es', 'it', 'de'];
  
  // 🔑 PERSISTANCE FORTE : lit depuis localStorage AU CHARGEMENT
  let currentLang = (function() {
    try {
      const saved = localStorage.getItem('afya_lang');
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch(e) {}
    return 'en';
  })();
  
  const originalTexts = new WeakMap();
  let mutationObserver = null;

  // ═══════════════════════════════════════════════════════════
  // 3) FONCTIONS DE TRADUCTION
  // ═══════════════════════════════════════════════════════════
  
  function translate(text) {
    if (!text) return text;
    const trimmed = text.trim();
    if (!trimmed) return text;
    if (currentLang === 'en') return text;
    
    // 1) Cherche traduction exacte
    const entry = TRANSLATIONS[trimmed];
    if (entry && entry[currentLang]) {
      return text.replace(trimmed, entry[currentLang]);
    }
    
    // 2) Cherche un pattern dynamique (avec nombre)
    for (const key in TRANSLATIONS) {
      const t = TRANSLATIONS[key];
      if (t._pattern && t._template && t._template[currentLang]) {
        const match = trimmed.match(t._pattern);
        if (match) {
          let translated = t._template[currentLang];
          // Remplace $1, $2, $3... par les groupes capturés
          for (let i = 1; i < match.length; i++) {
            translated = translated.replace('$' + i, match[i]);
          }
          return text.replace(trimmed, translated);
        }
      }
    }
    
    return text;
  }

  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const original = originalTexts.get(node) || node.textContent;
      if (!originalTexts.has(node)) {
        originalTexts.set(node, original);
      }
      const translated = translate(original);
      if (translated !== node.textContent) {
        node.textContent = translated;
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = node.tagName?.toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'code' || tag === 'pre') return;
      if (node.classList && node.classList.contains('no-translate')) return;
      if (node.getAttribute && node.getAttribute('translate') === 'no') return;
      
      if (node.hasAttribute && node.hasAttribute('placeholder')) {
        const orig = node.dataset._origPlaceholder || node.getAttribute('placeholder');
        if (!node.dataset._origPlaceholder) node.dataset._origPlaceholder = orig;
        const tr = TRANSLATIONS[orig.trim()];
        if (tr && tr[currentLang]) node.setAttribute('placeholder', tr[currentLang]);
        else if (currentLang === 'en') node.setAttribute('placeholder', orig);
      }
      
      for (const child of node.childNodes) {
        translateNode(child);
      }
    }
  }

  function translatePage() {
    if (currentLang === 'en') return;
    translateNode(document.body);
  }

  // ═══════════════════════════════════════════════════════════
  // 4) OBSERVER POUR LES NOUVEAUX CONTENUS
  // ═══════════════════════════════════════════════════════════
  
  function startObserver() {
    if (mutationObserver) mutationObserver.disconnect();
    
    mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          translateNode(node);
        }
      }
    });
    
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: false
    });
  }

  // ═══════════════════════════════════════════════════════════
  // 5) SYNCHRONISATION AVEC LE SYSTÈME INTERNE setLang()
  // ═══════════════════════════════════════════════════════════
  
  function syncInternalSystem() {
    // 🔑 Force la mise à jour du système interne de la page
    if (typeof window.setLang === 'function' && !window._afyaI18nHooked) {
      window._afyaI18nHooked = true;
      const originalSetLang = window.setLang;
      window.setLang = function(lang) {
        originalSetLang.call(this, lang);
        window.afyaI18n.setLang(lang);
      };
    }
    
    // 🔑 Si la page a une variable currentLang globale, on la synchronise
    if (typeof window.currentLang !== 'undefined' && window.currentLang !== currentLang) {
      try {
        window.currentLang = currentLang;
        // Si elle a une fonction pour mettre à jour le picker visuel
        if (typeof window.applyLang === 'function') window.applyLang(currentLang);
        if (typeof window.updateLangPicker === 'function') window.updateLangPicker(currentLang);
      } catch(e) {}
    }
  }

  // ═══════════════════════════════════════════════════════════
  // 6) API PUBLIQUE
  // ═══════════════════════════════════════════════════════════
  
  window.afyaI18n = {
    setLang: function(lang) {
      if (!SUPPORTED_LANGS.includes(lang)) return;
      currentLang = lang;
      try { localStorage.setItem('afya_lang', lang); } catch(e) {}
      
      if (lang === 'en') {
        document.querySelectorAll('*').forEach(el => {
          for (const node of el.childNodes) {
            if (node.nodeType === Node.TEXT_NODE && originalTexts.has(node)) {
              node.textContent = originalTexts.get(node);
            }
          }
        });
      } else {
        translatePage();
      }
      
      document.dispatchEvent(new CustomEvent('afya:langchange', { detail: { lang } }));
    },
    
    getLang: function() { return currentLang; },
    getSupportedLangs: function() { return [...SUPPORTED_LANGS]; },
    translate: translate,
    refresh: function() { translatePage(); }
  };

  // ═══════════════════════════════════════════════════════════
  // 7) INITIALISATION AVEC PERSISTANCE FORTE
  // ═══════════════════════════════════════════════════════════
  
  function init() {
    // Première traduction si pas en anglais
    translatePage();
    
    // Observer pour les contenus dynamiques
    startObserver();
    
    // Synchronise avec le système interne de la page
    syncInternalSystem();
    
    // Re-synchronise plusieurs fois pour rattraper les chargements tardifs
    setTimeout(() => { translatePage(); syncInternalSystem(); }, 200);
    setTimeout(() => { translatePage(); syncInternalSystem(); }, 800);
    setTimeout(() => { translatePage(); syncInternalSystem(); }, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  console.log('✅ AFYA i18n loaded — Current language:', currentLang);
})();