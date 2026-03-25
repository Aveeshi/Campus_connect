@echo off
set "JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-25.0.1.8-hotspot"
set "JAVACMD=%JAVA_HOME%\bin\java.exe"
set "MAVEN_HOME=%CD%\maven_clean_extracted\apache-maven-3.9.6"
set "CLASSWORLDS_JAR=%MAVEN_HOME%\boot\plexus-classworlds-2.7.0.jar"
set "CLASSWORLDS_LAUNCHER=org.codehaus.plexus.classworlds.launcher.Launcher"

echo Starting CampusConnect Backend with functional Maven...
echo JAVACMD: "%JAVACMD%"
echo CLASSWORLDS_JAR: "%CLASSWORLDS_JAR%"

"%JAVACMD%" ^
  -classpath "%CLASSWORLDS_JAR%" ^
  "-Dclassworlds.conf=%MAVEN_HOME%\bin\m2.conf" ^
  "-Dmaven.home=%MAVEN_HOME%" ^
  "-Dlibrary.jansi.path=%MAVEN_HOME%\lib\jansi-native" ^
  "-Dmaven.multiModuleProjectDirectory=%CD%" ^
  %CLASSWORLDS_LAUNCHER% spring-boot:run
