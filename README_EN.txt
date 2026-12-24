AYYILDIZ2 FILES
Made by FenrirX (Founder of AYYILDIZ2)


WHAT YOU NEED
  - VirtualBox (for the server)
  - Visual Studio 2022 with "Desktop development with C++" selected
  - WinSCP (to copy files from the server)
  Extract Files, Pack1, Pack2, Pack3 and Pack4 into the SAME folder.


1) SERVER
  - Double-click the .ova file and import it.
  - Before you start it, open Settings > Network. "Bridged Adapter" must be
    selected, and Name must be the card you use for the internet. Then start.
  - It installs itself on the first start. Do not turn it off until you see
    "KURULUM TAMAM" (installation complete).
  - User is root, password is empty. This command sets a password, turns on
    WinSCP access and shows the server IP:
         sh /root/kur/winscp_ac.sh
  - Start the server (1 = number of channels, up to 4):
         cd /usr/home/main
         ./start.sh 1

2) GAME (PC)
  - Connect with WinSCP (SFTP, port 22, root).
  - Download the folder /root/kur/istemci_anahtarlari next to this file.
  - Double-click istemci_kur.cmd and type the server IP.
    It does the rest. When it says "BİTTİ" (done), the game is ready in
    5_Istemci_Pack\istemci

3) ACCOUNT AND GM
         sh /root/kur/hesap_ekle.sh accountname
         sh /root/kur/hesap_ekle.sh accountname GmCharacterName
  After adding a GM, stop and start the server once. In the game type
  /gmkod YOURCODE to unlock the GM commands. F12 opens the GM panel and asks for
  the same code. The first GM is the founder and gives the other GMs their
  rights in F12 > Yetkiler.

4) WEBSITE AND ADMIN PANEL (optional)
  - On the ready machine the files are in /root/web. On your own FreeBSD, copy
    everything from the Web archive to /root/web with WinSCP. Then:
         sh /root/web/site_kur.sh
  - It asks for your panel e-mail and password, then shows the addresses.
  - The website has a language menu. The admin panel is in Turkish.

5) OTOPACK (automatic updates for players, optional)
  - Double-click 6_Otopack\otopack.cmd and type your website address.
  - Copy everything inside the yayin folder to this folder on the server:
    /usr/local/www/ay2/site/oyun
  - Give players the 5_Istemci_Pack\istemci folder. They start AYYILDIZ2.exe
  - After a change, run otopack.cmd again and copy yayin again.
    The version number goes up by itself.
  - 6_Otopack\dosyalar.txt lists the files that are sent.


ON YOUR OWN FREEBSD
  FreeBSD 14 amd64 with lib32 selected during setup. Copy the files to
  /root/kur and run:
         sh /root/kur/kur.sh

QUESTIONS
  Is there a ready account?    No, you create it in step 3.
  The game does not connect?   Is the server running? Is the IP right?
                               Is the network set to Bridged, with the right
                               card? If the IP is 10.0.2.15, it is not.
  Typed the wrong IP?          Run istemci_kur.cmd again.
  Changed something in a pack? Run istemci_kur.cmd again.
  Changed a quest?             ./quest_derle.sh on the server, then /reload q
  Game in English?             Pick the flag on the login screen.
  Android?                     The source is in 4_Istemci_Kaynak\m2android
  iOS?                         The source builds, but it was not tested on an iPhone.
                               You sign it yourself.

IMPORTANT
  - Keys are created on your own computer. Never share the istemci_anahtarlari
    and keys folders, and keep a backup.
  - Do not turn off the firewall. Do not open ports 3306 and 40000 to the net.
  - Put your own addresses where you see ayyildiz2.com, example.com and DAVETKODU.


LAST WORDS
  This game is only visuals. Nobody should try to sell it for money. Do it as
  a hobby and work to make people really happy.

  Money is not everything in life. Health comes first, then helping each other.
  The value of doing a job well cannot be measured in money.
  I am not very rich either. None of this was easy to make, but I lost nothing
  by sharing it.

  If it helps you, follow us on Instagram as a thank you:
  instagram.com/ayyildiz2tr

  FenrirX
  Founder of AYYILDIZ2
