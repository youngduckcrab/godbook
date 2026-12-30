---
title: 경로 대수
summary: 퀴버의 경로를 이어 붙이는 일을 곱셈으로 하는 대수를 만들고, 퀴버의 표현이 그 대수의 왼쪽 가군과 같은 것임을 보인다. 이 사전으로 단순표현과 길이를 정하고, 근기를 구해 비순환 퀴버를 그 경로 대수에서 되찾는다.
concepts:
  - path-algebra
  - representations-as-modules-over-the-path-algebra
  - path-algebra-examples
  - simple-representations-of-a-quiver
  - radical-of-the-path-algebra
  - quiver-determined-by-its-path-algebra
---

앞 단원에서 표현은 여러 공간과 여러 선형사상의 묶음이었습니다. 부분, 몫, 직합을 꼭짓점마다 따로 만들었는데, 그때마다 가군에서 본 것과 닮은 말이 나왔습니다. 이 단원에서는 그것이 우연이 아님을 봅니다. 표현은 실제로 어떤 환의 왼쪽 가군입니다. 비가환대수 입문의 [[left-module|왼쪽 가군]], [[composition-series-of-a-left-module|조성열]], [[jacobson-radical|제이컵슨 근기]]를 먼저 읽었다고 가정합니다.

그 환이 [[path-algebra|경로 대수]]입니다. 경로를 기저로 두고 이어지는 경로는 이어 붙이고 이어지지 않는 경로의 곱은 $0$으로 정합니다. 길이가 $0$인 경로들은 합이 $1$인 멱등원이 되어, 섞어 놓은 공간에서 꼭짓점마다의 공간을 다시 골라냅니다. [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]는 이 골라내기로 표현과 가군 사이의 사전을 만듭니다. 사상, 부분, 몫, 직합, 완전열이 모두 사전에 들어 있어서, 뒤에서는 두 말을 오가며 씁니다.

[[path-algebra-examples|경로 대수의 예]]에는 낯익은 대수가 나옵니다. 고리 하나에서는 다항식환이, 한 방향인 한 줄에서는 삼각행렬의 대수가 나옵니다. [[simple-representations-of-a-quiver|단순표현]]은 자기보다 작은 영이 아닌 부분표현을 품지 않은 표현입니다. 비순환 퀴버에서는 꼭짓점마다 하나씩만 있고, 유한차원 표현의 길이와 중복도는 꼭짓점의 차원으로 바로 읽힙니다. 순환이 있으면 단순표현이 더 있고, 고리 하나에서는 모닉 기약 다항식마다 하나씩 있습니다.

마지막 두 항목은 경로 대수에서 퀴버를 되찾습니다. [[radical-of-the-path-algebra|경로 대수의 근기]]는 비순환 퀴버에서 화살표들이 만드는 아이디얼이 바로 근기임을 보이고, [[quiver-determined-by-its-path-algebra|경로 대수가 퀴버를 정한다]]는 근기로 나눈 몫에서 꼭짓점을, 근기를 그 제곱으로 나눈 몫에서 화살표의 개수를 읽습니다. 그래서 비순환 퀴버의 화살표의 방향을 바꾸어 동형이 아닌 퀴버가 되면 경로 대수도 동형이 아닙니다.
