---
title: 안쪽의 정칙성과 고전적 해
summary: 약한 해가 영역의 안쪽에서 얼마나 매끄러운지를 증명한다. 약한 뜻의 조화함수가 보통의 조화함수라는 것에서 시작해 푸아송 방정식과 계수가 변하는 방정식으로 넓히고, 장벽함수로 경계까지의 연속을 얻어 고전적 해가 있다는 정리로 끝낸다.
concepts: [weyl-lemma, interior-estimates-for-harmonic-functions, weighted-means-of-superharmonic-functions, weak-solutions-near-smooth-data, higher-sobolev-spaces-and-continuity, difference-quotients-and-interior-regularity, boundary-continuity-by-barriers, classical-solvability-of-the-poisson-problem]
---

앞 단원에서 얻은 약한 해는 완비화의 원소이고, 점마다의 값도 두 번째 도함수도 없을 수 있습니다. 이 단원은 오른쪽과 계수가 매끄러우면 그 원소를 안쪽에서 매끄러운 함수가 준다는 것을 증명합니다. 첫걸음은 오른쪽이 $0$인 경우입니다. [[weyl-lemma|바일의 보조정리]]는 라플라스 방정식을 시험함수로 읽은 식만 만족해도 그 원소를 매끄러운 조화함수가 준다고 말합니다. 공 위의 무게로 평균을 내면 조화함수는 그대로 남는다는 것이 열쇠입니다.

다음 두 항목은 같은 평균에서 더 많은 것을 읽습니다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]은 조화함수의 모든 도함수를 제곱적분의 크기로 누릅니다. 그래서 제곱적분의 뜻으로 수렴하는 조화함수들은 안쪽에서 도함수까지 고르게 수렴합니다. [[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]는 라플라시안이 $0$ 이하인 함수에서 평균이 어떻게 변하는지를 보고, 연결된 영역의 안쪽 점에서 최솟값을 갖는 그런 함수는 상수뿐이라는 것을 얻습니다.

그러면 오른쪽이 $0$이 아니면 어떻게 될까요? [[weak-solutions-near-smooth-data|오른쪽 변이 매끄러운 곳의 약한 해]]는 보통의 해를 하나 빼서 바일의 보조정리로 돌아갑니다. 평면에서는 로그 퍼텐셜이 그 해를 줍니다. 이 정리는 국소적이어서, 오른쪽이 어느 원판에서 두 번 연속미분가능하면 다른 곳이 어떻든 그 원판에서는 해도 그렇습니다.

계수가 변하는 방정식에는 뺄 만한 해가 마련되어 있지 않으므로 다른 길로 갑니다. [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]은 약하게 여러 번 미분되는 원소는 연속인 함수가 준다는 것을 보입니다. 필요한 횟수는 차원에 따라 늘어납니다. [[difference-quotients-and-interior-regularity|차분몫과 안쪽 정칙성]]은 방정식을 조금 옮겨 빼는 방법으로 약한 해가 안쪽에서 두 번 약하게 미분된다는 것을 증명하고, 계수와 오른쪽이 매끄러우면 이것을 되풀이해 해가 매끄럽다는 것을 얻습니다.

여기까지는 모두 안쪽의 이야기입니다. 경계에서는 영역의 모양이 문제가 됩니다. [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]]은 경계의 점에 바깥에서 공을 붙일 수 있으면 해가 그 점에서 정말로 경계값에 다가간다는 것을 보입니다. 마지막 항목 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]는 이 모든 것을 이어 붙입니다. 볼록한 유계 영역이나 거기서 닫힌 공 몇 개를 도려낸 영역에서, 오른쪽이 유계이고 충분히 매끄러우며 경계값이 매끄러운 함수에서 오면 푸아송 방정식에는 경계까지 연속인 고전적 해가 정확히 하나 있습니다. 첫머리에서 넓혀 놓은 해의 뜻이 원래의 문제로 돌아오는 자리입니다.
