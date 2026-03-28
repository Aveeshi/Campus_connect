@echo off
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
set "MAVEN_HOME=%CD%\maven_clean_extracted\apache-maven-3.9.6"
echo Starting CampusConnect Backend using maven_clean_extracted...
call "%MAVEN_HOME%\bin\mvn.cmd" spring-boot:run
