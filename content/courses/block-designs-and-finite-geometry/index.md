---
title: 블록 설계와 유한기하
title_en: Block Designs and Finite Geometry
summary: 유한 개의 점과 블록을 고르게 배열하는 문제를 다루는 강의입니다. 블록 설계와 대칭 설계, 브루크–라이저–촐라 정리와 차이집합, 아다마르 행렬, 직교하는 라틴 방진과 서른여섯 장교 문제, 유한한 아핀평면과 세그레의 정리, 슈타이너 삼중계와 비트 설계를 증명과 함께 다룹니다.
level: undergrad
order: 79
track: 대수
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, linear-algebra-3, combinatorics-and-graphs, complex-linear-algebra, representation-theory-of-finite-groups, modules-2, elliptic-curves-intro, coding-theory, quadratic-forms-and-hasse-minkowski, plane-algebraic-curves, groebner-bases, field-theory-2, partitions-and-q-series, number-theory-3, ring-theory-2, spectral-graph-theory, additive-combinatorics-intro, complex-numbers, group-theory-2, lebesgue-integration, number-theory-2]
status: in-progress
---

여학생 열다섯 명이 이레 동안 날마다 세 명씩 다섯 줄로 산책을 합니다. 어느 두 사람도 같은 줄에 두 번 서지 않게 줄을 정할 수 있을까요? 이 강의는 이처럼 유한 개의 대상을 고르게 짝짓는 배열이 언제 있고 언제 없는지를 다룹니다. 있는 것은 유한체와 군으로 만들고, 없는 것은 행렬과 이차형식으로 증명합니다.

앞부분은 블록 설계입니다. 점 $v$개와 점 $k$개짜리 블록들이 있고, 서로 다른 두 점을 함께 담은 블록이 언제나 $\lambda$개인 배열을 $2$-$(v, k, \lambda)$ 설계라 합니다. 여기서 $v > k \ge 2$이고 $\lambda \ge 1$입니다. 점과 블록의 관계를 행렬로 적으면 블록이 점보다 적을 수 없다는 피셔 부등식이 나옵니다. 블록과 점의 개수가 같은 대칭 설계에서는 브루크–라이저–촐라 정리가 필요조건을 하나 더 줍니다. $v$가 짝수이면 $k - \lambda$가 제곱수이고, $v$가 홀수이면 정해진 이차방정식에 모두 $0$은 아닌 정수해가 있어야 합니다. 이어서 유한 아벨군의 차이집합을 옮겨 대칭 설계를 만들고, 승수로 차이집합을 찾거나 없음을 증명합니다. 성분이 $1$이나 $-1$이고 행끼리 직교하는 아다마르 행렬은 크기가 $1$, $2$이거나 $4$의 배수여야 합니다. $88$ 이하의 $4$의 배수에서는 모두 만듭니다.

가운데 부분은 라틴 방진입니다. 위수가 $2$ 이상인 $n$이면 서로 직교하는 라틴 방진은 많아야 $n - 1$개이고, $n$이 소수의 거듭제곱이면 $n - 1$개가 있습니다. 직교하는 두 방진은 위수가 $2$도 $6$도 아닐 때 언제나 있습니다. 위수 $6$에 없다는 것이 서른여섯 장교 문제의 답이고, 컴퓨터를 쓰지 않고 증명합니다. 이어서 위수 $n$인 유한 아핀평면이 있는 것, 유한 사영평면이 있는 것, 서로 직교하는 라틴 방진 $n - 1$개가 있는 것이 $n \ge 2$에서 모두 같음을 봅니다.

뒷부분은 기하와 부호입니다. 유한체 위의 사영공간과 아핀공간에서 설계를 얻고, 체에서 오지 않는 위수 $9$의 평면을 하나 만듭니다. 원소의 개수가 홀수인 유한체 위의 사영평면에서는 오벌이 모두 이차곡선의 점 전체라는 세그레의 정리를 증명합니다. 마지막 단원은 처음의 물음으로 돌아가 여학생 열다섯 명의 날짜표를 만듭니다. 슈타이너 삼중계는 점의 개수 $v \ge 3$을 $6$으로 나눈 나머지가 $1$이거나 $3$일 때, 그리고 그때만 있습니다. 끝으로 어느 다섯 점을 골라도 그것을 담은 블록이 꼭 하나인 설계 두 개를 만듭니다. 점이 $24$개인 것은 확장 이진 골레이 부호에서, $12$개인 것은 점이 $13$개인 사영평면에서 얻습니다.

이름의 약속은 다음과 같습니다. **블록**은 첨수가 붙은 족 $(B_t)_{t \in T}$이므로 같은 블록이 되풀이되어도 됩니다. 결합행렬은 점이 행이고 블록이 열입니다. **차이집합**(difference set)은 한 집합에서 다른 집합의 원소를 뺀 차집합과 다른 말입니다. 대칭 설계에서 $n = k - \lambda$로 쓰지만 이 수를 위수라 부르지 않습니다. **위수**는 평면, 라틴 방진, 아다마르 행렬, 슈타이너 삼중계마다 따로 정하며, 군의 위수와도 다릅니다. 사영공간 $PG(d, q)$의 $d$는 벡터공간의 차원보다 $1$이 작습니다. **오벌**은 위수 $n$인 평면에서 어느 세 점도 한 직선에 있지 않은 점 $n + 1$개의 집합입니다.

앞의 강의에서 여러 도구를 빌립니다. 유한 사영평면과 비트의 소거 정리는 강의 "이차형식과 하세–민코프스키 정리", 유한체는 강의 "다항식환과 체"의 것입니다. 체 위의 사영평면과 이차곡선의 매개화는 강의 "대수곡선 입문: 종결식과 베주 정리", 완전 부호와 해밍 부호는 강의 "부호 이론"의 것입니다. 홀의 정리는 "조합론과 그래프 이론", 합성곱은 "덧셈 조합론", 크로네커 곱은 "가군 2: 텐서곱과 외대수", 제곱 판정값은 "타원곡선 입문", 강한 정칙 그래프는 "스펙트럼 그래프 이론"에서 가져옵니다. 이 도구들은 쓰는 자리마다 해당 항목으로 이어 두었습니다.

주로 견주어 본 문헌은 Vladimir N. Potapov 의 강의록(출처 항목 `potapov-perfect-combinatorial-structures`), Michael Huber 의 글(출처 항목 `huber-coding-theory-algebraic-combinatorics`), Guillermo Nuñez Ponasso 의 학위논문(출처 항목 `nunez-ponasso-maximal-determinant-matrices`)입니다. 서른여섯 장교 문제는 Harold N. Ward 의 글(출처 항목 `ward-thirty-six-officers`), 세그레의 정리는 Browne 등의 글(출처 항목 `browne-dougherty-o-cathain-segre-theorem`)과 견주었습니다. 진술이나 증명이 출처와 다른 곳은 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다음은 다루지 않습니다: $6$으로 나눈 나머지가 $3$인 모든 위수의 커크먼 삼중계, $4$의 모든 배수에서 아다마르 행렬을 만드는 일, 둘째 승수 정리, 아벨군이 아닌 군의 차이집합, 아스무스–맷슨 정리, 마티외 군, 비트 설계의 유일성, 평면의 좌표화와 분류, 분해 가능한 설계에 관한 보스의 부등식, 이차 잉여 부호.
