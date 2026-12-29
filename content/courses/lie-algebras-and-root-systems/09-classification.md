---
title: 동형 정리와 분류
summary: 근계가 같은 두 복소 반단순 리 대수가 동형이고 모든 근계가 리 대수에서 나온다는 것을 보인다. 극대 토랄 부분대수가 서로 켤레라는 것까지 더해, 단순 복소 리 대수를 딘킨 도형으로 빠짐없이 분류한다.
concepts:
  - simple-root-vector-generators
  - isomorphism-theorem-for-semisimple-lie-algebras
  - matrices-attached-to-a-root-system
  - simple-lie-algebra-of-a-root-system
  - automorphisms-from-nilpotent-elements
  - regular-elements-of-a-semisimple-lie-algebra
  - conjugacy-of-maximal-toral-subalgebras
  - classification-of-simple-lie-algebras
---

앞 단원까지 온 길은 한 방향이었습니다. 반단순 리 대수에서 극대 토랄 부분대수를 고르고, 근을 읽고, 단순근을 골라 딘킨 도형까지 내려왔습니다. 이제 거꾸로 물을 차례입니다. 도형이 같으면 리 대수도 같을까요? 도형마다 리 대수가 있을까요? 그리고 극대 토랄 부분대수를 다르게 골라도 같은 도형이 나올까요? 세 물음에 모두 그렇다고 답하면 단순 복소 리 대수의 분류가 끝납니다.

첫 물음은 두 항목에 걸쳐 답합니다. [[simple-root-vector-generators|단순근 벡터로 된 생성원]]은 리 대수 전체를 단순근의 개수만큼의 $e_i$와 $f_i$로 줄입니다. 이 생성원 사이의 괄호에는 카르탕 행렬의 정수만 나옵니다. [[isomorphism-theorem-for-semisimple-lie-algebras|반단순 리 대수의 동형 정리]]는 그 정수가 같으면 생성원을 생성원으로 보내는 동형사상이 있다고 말합니다. 증명은 직합 안에서 그래프를 만드는 방법이고, 처음 읽을 때는 단순인 경우만 따라가도 충분합니다.

둘째 물음에는 근계만 가지고 리 대수를 만들어서 답합니다. [[matrices-attached-to-a-root-system|근계에서 만든 행렬]]은 근마다 자리를 하나씩 놓고 그 사이를 움직이는 행렬을 적습니다. 성분은 근열에서 몇째 자리인지를 센 자연수입니다. 이 단원에서 계산이 가장 많은 항목이니, $\mathrm{A}_1$형과 $\mathrm{B}_2$형의 예를 옆에 두고 읽기를 권합니다. [[simple-lie-algebra-of-a-root-system|근계에서 만든 단순 리 대수]]는 이 행렬들이 생성하는 리 대수가 단순 리 대수이고, 처음에 넣은 근계를 그대로 돌려준다는 것을 보입니다. 앞에서 도형만 보았던 $\mathrm{E}_6$, $\mathrm{E}_7$, $\mathrm{E}_8$, $\mathrm{F}_4$, $\mathrm{G}_2$에도 이제 리 대수가 하나씩 생깁니다.

셋째 물음에는 다른 종류의 도구가 필요합니다. [[automorphisms-from-nilpotent-elements|멱영원에서 나온 자기동형]]은 지수함수의 급수가 유한 번에 끝나는 경우만 써서 리 대수의 자기동형을 넉넉히 만듭니다. [[regular-elements-of-a-semisimple-lie-algebra|반단순 리 대수의 정칙 원소]]는 극대 토랄 부분대수를 고르지 않고도 할 수 있는 말입니다. 정칙 원소의 중심화가 극대 토랄 부분대수이고, 모두 이렇게 나옵니다. 여기서는 다변수 해석의 역함수 정리를 씁니다. 앞의 여덟 단원에 없던 도구이니, 그 정리의 진술을 다시 읽고 시작하면 좋습니다. [[conjugacy-of-maximal-toral-subalgebras|극대 토랄 부분대수의 켤레]]는 정칙 원소들을 길로 이어, 어느 두 극대 토랄 부분대수도 자기동형으로 옮겨진다는 것을 보입니다. 그래서 근계 앞에 붙던 "$\mathfrak{t}$에 관한"이라는 말을 뗄 수 있습니다.

이제 [[classification-of-simple-lie-algebras|단순 복소 리 대수의 분류]]를 말할 수 있습니다. 네 계열 $\mathfrak{sl}$, $\mathfrak{so}$(홀수와 짝수), $\mathfrak{sp}$와 다섯 개의 예외가 전부입니다. 크기가 작을 때 형의 이름이 겹치던 일도 여기서 매듭을 짓습니다. $\mathfrak{so}_5(\mathbb{C})$는 $\mathfrak{sp}_4(\mathbb{C})$와, $\mathfrak{so}_6(\mathbb{C})$는 $\mathfrak{sl}_4(\mathbb{C})$와 동형입니다.

이 강의는 괄호 하나가 주어진 벡터공간에서 출발해, 조건 두 개로 된 단순이라는 정의가 그림 아홉 가지로 바뀌는 데까지 왔습니다. 가는 길에 고른 것이 많았습니다. 극대 토랄 부분대수, 근 벡터, 단순근이 그렇습니다. 어느 것을 골라도 결과가 같다는 것을 하나씩 확인한 일이 이 단원의 절반입니다. 증명을 다시 볼 때는 무엇을 골랐고 그것이 어디서 지워지는지를 따라가 보면 좋습니다.
