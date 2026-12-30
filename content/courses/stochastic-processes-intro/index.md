---
title: 확률과정 입문
title_en: Introduction to Stochastic Processes
summary: 끝없이 이어지는 우연한 과정을 하나의 확률공간에서 다룬다. 경로 공간과 거의 확실한 사건에서 시작해 분기과정의 멸종, 마팅게일의 수렴과 집중 부등식, 가산 상태의 마르코프 연쇄의 되돌아옴과 정상분포로의 수렴을 증명하고, 포아송 과정과 연속시간 연쇄로 대기행렬을 살핀다.
level: undergrad
order: 85
track: 해석
requires: [ordinary-differential-equations, improper-integrals, ramsey-and-probabilistic-method, central-limit-theorem, number-theory-3, mathematical-statistics-intro, riemann-integral, language-of-math, analysis-intro, number-theory-intro, linear-algebra-2, polynomials-fields-and-galois, linear-algebra-4, series-and-power-series, lebesgue-integration, combinatorics-and-graphs, discrete-probability, field-theory-2, markov-chains, random-walks-and-electric-networks, ergodic-theory-intro]
status: complete
---

동전을 앞면이 나올 때까지 던진다고 합시다. 언젠가는 앞면이 나올까요? 세대마다 자손의 수가 우연히 정해지는 집안은 언젠가 끊길까요? 가게 앞의 줄은 시간이 지나면 일정한 모습에 가까워질까요? 이 물음들에는 몇 번째에, 언제까지라는 말이 없습니다. 유한 번의 시행만 담은 확률공간에서는 이런 사건을 하나의 집합으로 적을 수 없습니다. 이 강의는 처음부터 끝까지의 경로 하나하나가 원소인 공간을 만들고, 그 위에서 이런 물음에 답합니다.

첫 단원은 그 공간을 만듭니다. 유한한 시각에 관한 확률이 서로 맞기만 하면 경로 전체의 공간에 확률이 하나 정해집니다. 그 위에서 기댓값과 "거의 확실히"를 정하고, 극한과 기댓값의 차례를 바꾸어도 되는 때를 가린 뒤, 상태가 가산 개인 마르코프 연쇄를 놓습니다. 둘째 단원은 갈톤–왓슨 분기과정입니다. 자손의 수가 언제나 하나인 경우를 빼면, 자손 수의 평균이 $1$보다 큰지에 따라 멸종하지 않을 확률이 양수인지가 갈립니다.

셋째와 넷째 단원은 공정한 내기를 옮긴 마팅게일을 다룹니다. 유한한 시각의 마팅게일은 앞의 강의에서 배웠고, 여기서는 끝없이 이어질 때 거의 확실히 수렴하는 조건을 증명합니다. 이어서 걸음마다의 변화가 작은 마팅게일이 평균 근처에 모인다는 집중 부등식을 얻고 무작위 그래프와 항아리에 씁니다.

다섯째와 여섯째 단원은 가산 상태의 마르코프 연쇄입니다. 상태가 무한히 많으면 연쇄가 떠나가 돌아오지 않을 수도 있고, 돌아오더라도 돌아오는 데 걸리는 시간의 평균이 무한할 수도 있습니다. 모든 상태가 서로 오가는 연쇄에서는 이 구별이 정상분포가 있는지를 정합니다. 정상분포가 있고 주기가 $1$이면 어디서 출발하든 분포가 정상분포로 수렴합니다.

일곱째와 여덟째 단원에서는 시간이 연속으로 흐릅니다. 일정한 비율로 손님이 도착하는 포아송 과정을 만들고, 기다리는 시간이 서로 독립인 지수분포임을 보입니다. 이어서 떠나는 비율이 위로 유계이면 옮기는 비율만으로 상태가 가산 개인 연속시간 연쇄가 하나로 정해진다는 것과 그 정상분포로의 수렴을 증명합니다. 마지막에는 창구가 하나인 대기행렬에서 줄의 길이와 기다리는 시간의 분포를 구하고, 나가는 손님이 다시 포아송 과정이라는 버크 정리와, 확률 없이 성립하는 리틀의 법칙을 증명합니다.

틀의 약속은 다음과 같습니다. 시각의 집합과 상태의 집합은 언제나 가산입니다. 확률은 유한한 시각만으로 정해지는 집합들에 먼저 주고, 그 밖의 집합은 지시함수가 적분가능할 때에만 확률이 정해진다고 말합니다. σ-대수로 넓히지 않으므로 모든 사건에 확률이 있다고는 말하지 않고, 쓰는 사건마다 확률이 정해진다는 것을 보입니다. 가산 개의 함수를 한꺼번에 다룰 때에는 그 급수 표현이 하나의 족으로 주어졌는지를 늘 확인합니다. "거의 확실히"는 예외인 경로의 집합이 영집합이라는 뜻입니다. 이 강의의 "되돌아온다"는 상태에 관한 말이고, 앞의 강의의 되돌아오는 회로망과는 회로망 위의 걷기에서 이어집니다.

앞의 강의에서 여러 도구를 빌립니다. 이산 확률공간의 기댓값과 독립은 강의 "이산 확률", 상태가 유한 개인 연쇄는 "마르코프 연쇄", 회로망 위의 걷기와 유한한 시각의 마팅게일은 "랜덤워크와 전기회로망", 집합대수 위의 확률과 적분, 큰 수의 강법칙은 "에르고딕 이론 입문"의 것입니다. 지수분포의 밀도는 "수리통계학 입문", 행렬 지수는 "상미분방정식 입문"에 있습니다.

주로 견주어 본 문헌은 Matthew Lorig 의 강의록(출처 항목 `lorig-applied-probability-and-stochastic-processes`), Nima Moshayedi 의 강의록(출처 항목 `moshayedi-lectures-on-probability-theory`), Nils Berglund 의 강의록(출처 항목 `berglund-processus-aleatoires`), Gordan Žitković 의 강의 노트(출처 항목 `zitkovic-introduction-to-stochastic-processes`)입니다. 분기과정에는 Romain Abraham 과 Jean-François Delmas 의 강의록(출처 항목 `abraham-delmas-galton-watson-trees`), 여러 예와 대기행렬에는 Charles M. Grinstead 와 J. Laurie Snell 의 책(출처 항목 `grinstead-snell-introduction-to-probability`)도 견주었습니다. 틀이 다르므로 진술과 증명이 출처와 다른 곳이 많고, 다른 곳은 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다음은 다루지 않습니다: 모든 실수 시각을 한꺼번에 담은 경로 공간, 브라운 운동과 확률적분, σ-대수에 대한 조건부 기댓값, 떠나는 비율이 위로 유계가 아닌 연속시간 연쇄(창구가 무한히 많은 대기행렬과 유한한 시간에 끝없이 뛰는 연쇄), 간격이 자연수가 아닌 갱신 과정.
