---
title: 이산수학 길잡이
title_en: A Guide to Discrete Mathematics
summary: 이산수학 과목에서 배우는 논리와 집합, 정수, 세기, 그래프, 불 대수, 점화식, 알고리즘, 이산 확률, 유한 오토마톤을 이 사이트의 여러 강의에서 골라 공부하는 순서로 묶은 안내입니다. 단원마다 무엇을 먼저 보아야 하는지와 아직 없는 주제도 적었습니다.
stages:
  - title: 수학의 언어
    note: 고등학교 수학만 알면 시작할 수 있습니다. 뒤의 모든 단계가 이 여덟 단원의 말과 증명 방법을 씁니다.
    courses:
      - course: language-of-math
        why: 명제와 집합, 한정 기호의 뜻을 정하고 직접 증명, 대우, 귀류법, 귀납법으로 증명하는 법을 익힙니다. 관계와 함수, 전단사로 집합의 크기를 비교하는 법도 여기에서 배웁니다.
        core: [language-of-math/01, language-of-math/02, language-of-math/03, language-of-math/04, language-of-math/05, language-of-math/06, language-of-math/07, language-of-math/08]
  - title: 정수와 합동식
    note: "이 단계는 두 강의를 오갑니다. 수학의 언어 9단원이 정수론 입문 1단원의 정렬 원리를 쓰고, 정수론 입문 4단원이 수학의 언어 9단원의 원소의 개수를 쓰기 때문입니다. 아래에 놓인 차례대로 보면 됩니다."
    courses:
      - course: number-theory-intro
        why: 나눗셈 정리와 유클리드 호제법, 소인수분해, 합동식의 계산을 배웁니다. 정렬 원리는 뒤의 세기와 그래프의 증명에도 나옵니다.
        core: [number-theory-intro/01, number-theory-intro/02, number-theory-intro/03]
      - course: language-of-math
        why: 유한집합의 원소의 개수가 하나로 정해진다는 것과 비둘기집 원리를 증명합니다. 3단계의 모든 단원이 이 단원을 씁니다.
        core: [language-of-math/09]
      - course: number-theory-intro
        why: 오일러 정리와 페르마의 소정리를 증명합니다. RSA 암호의 계산이 이 정리들에서 나옵니다. 5단원의 윌슨 정리는 건너뛰어도 되지만, 그 단원의 첫 항목인 계승은 3단계에서 쓰므로 읽어 둡니다.
        core: [number-theory-intro/04]
        more: [number-theory-intro/05]
  - title: 세기와 그래프
    note: "이 강의는 추상대수와 해석학 입문을 비롯한 여러 강의의 항목을 인용하지만, 이 단계의 여섯 단원을 읽으려고 그 강의들을 모두 배울 필요는 없습니다. 이 쪽 위의 안내글에 적은 다섯 항목을 먼저 읽고, 나머지는 만날 때마다 그 항목의 진술만 확인하면 됩니다."
    courses:
      - course: combinatorics-and-graphs
        why: 앞의 세 단원에서 경우를 나누어 세고 곱해서 세는 원리, 조합과 순열, 비둘기집 원리와 포함배제를 배웁니다. 뒤의 세 단원에서 그래프와 나무, 오일러 회로, 색칠, 매칭을 배웁니다. 4단원과 5단원, 9단원은 5단계에서 봅니다.
        core: [combinatorics-and-graphs/01, combinatorics-and-graphs/02, combinatorics-and-graphs/03, combinatorics-and-graphs/06, combinatorics-and-graphs/07, combinatorics-and-graphs/08]
  - title: 관계의 폐포와 불 대수
    note: "1단계의 관계, 귀납법, 논리와 집합의 법칙을 잇습니다. 먼저 아래 두 강의에서 몇 항목만 읽어 두면 됩니다. 관계를 다루는 1단원은 나머지와 떨어져 있어 따로 보아도 되고, 2단원부터는 차례대로 봅니다. 뒤 단계의 꼭 볼 단원은 이 강의의 단원을 쓰지 않습니다."
    courses:
      - course: set-theory-size-order-choice
        why: 2단원의 첫 두 항목인 부분순서와 전순서, 부분순서집합의 상계와 최대·극대 원소만 읽습니다. 관계의 폐포와 불 대수의 순서가 이 말을 씁니다. 첫 항목은 6단계의 정렬에서도 씁니다.
        more: [set-theory-size-order-choice/02]
      - course: mathematical-logic-intro
        why: 1단원에서 기호열, 규칙에 대해 닫힌 가장 작은 부분집합, 유일하게 읽히는 닫힘 위의 재귀 정리의 세 항목만 읽습니다. 구조적 귀납법이 이것들로 쓰여 있습니다. 명제 논리식을 다루는 항목은 건너뛰어도 됩니다.
        more: [mathematical-logic-intro/01]
      - course: boolean-algebra-and-relations
        why: 관계를 잇고 추이 폐포를 구하는 법, 규칙으로 만든 집합 위의 구조적 귀납법, 명제와 집합의 공통된 법칙을 공리로 삼은 불 대수, 모든 불 함수를 식으로 적는 표준형을 차례로 배웁니다. 4단원에서 NAND 하나로 모든 불 함수를 만듭니다. 5단원은 식을 가장 짧게 줄이는 카르노 맵과 콰인–매클러스키 방법입니다.
        core: [boolean-algebra-and-relations/01, boolean-algebra-and-relations/02, boolean-algebra-and-relations/03, boolean-algebra-and-relations/04]
        more: [boolean-algebra-and-relations/05]
  - title: 점화식과 생성함수
    note: 이 단계는 환과 체, 다항식, 벡터공간의 말로 쓰여 있어 앞 단계보다 미리 알아야 할 것이 많습니다. 6단계부터 8단계까지의 꼭 볼 단원은 조합론과 그래프 이론의 4단원, 5단원, 9단원을 쓰지 않으므로 뒤로 미루어도 됩니다.
    courses:
      - course: abstract-algebra
        why: 점화식 단원이 쓰는 군, 환, 체의 정의를 찾아보는 곳입니다. 계수가 실수인 점화식만 읽는다면 체를 실수 전체로 바꾸어 읽고, 이 단원들은 필요할 때 찾아봅니다.
        more: [abstract-algebra/01, abstract-algebra/02, abstract-algebra/07]
      - course: polynomials-fields-and-galois
        why: 1단원에 합의 기호와 이항계수, 이항정리가 있고, 2단원에 다항식환, 4단원에 점화식의 해 전체를 말할 때 쓰는 기저와 차원이 있습니다.
        more: [polynomials-fields-and-galois/01, polynomials-fields-and-galois/02, polynomials-fields-and-galois/04]
      - course: combinatorics-and-graphs
        why: 4단원에서 점화식이 수열을 하나로 정한다는 것과 특성근으로 일반항을 구하는 법을 배웁니다. 5단원은 수열을 멱급수의 계수로 다루며, 다항식환을 배운 뒤에 보는 것이 좋습니다. 9단원은 집합을 조각으로 나누는 방법의 수인 스털링 수와 벨 수입니다. 제2종 스털링 수, 전사와의 관계, 벨 수의 세 항목은 3단계의 세기를 마쳤으면 먼저 읽어도 됩니다. 제1종 스털링 수는 치환의 궤도를, 마지막 항목인 생성함수는 5단원을 씁니다.
        core: [combinatorics-and-graphs/04]
        more: [combinatorics-and-graphs/05, combinatorics-and-graphs/09]
  - title: 알고리즘과 걸음 수
    note: "문제를 푸는 절차마다 멈춘다는 것, 답이 맞다는 것, 몇 걸음이 걸리는지를 증명합니다. 3단계까지의 내용과 이 쪽 위의 안내글에 적은 몇 항목이면 읽을 수 있습니다. 1단원의 정수 로그와 실수 로그, 2단원의 실수 지수로 쓴 마스터 정리는 리만 적분 강의의 로그를 쓰므로 건너뛰어도 됩니다."
    courses:
      - course: algorithms-intro
        why: 1단원에서 O 표기와 걸음을 세는 약속을 배우고, 2단원에서 분할 정복의 점화식을 마스터 정리로 풉니다. 3단원은 이진 탐색과 정렬, 4단원은 이진 나무의 순회와 힙입니다. 5단원에서 너비 우선 탐색과 깊이 우선 탐색을, 6단원에서 최단 경로와 프림의 알고리즘을 배웁니다. 5단원과 6단원은 2단원부터 4단원까지를 쓰지 않으므로 그래프를 먼저 보아도 됩니다. 7단원의 최대 흐름은 10단계에서 봅니다.
        core: [algorithms-intro/01, algorithms-intro/02, algorithms-intro/03, algorithms-intro/04, algorithms-intro/05, algorithms-intro/06]
  - title: 이산 확률
    note: "이 강의는 표본공간이 가산 무한집합인 경우까지 다루므로 급수와 극한을 씁니다. 표본공간이 유한집합이면 확률은 유한 합입니다. 처음에는 그 경우로 읽고, 기하분포와 포아송분포처럼 무한한 합이 나오는 항목은 급수를 배운 뒤에 읽어도 됩니다. 1단원의 마지막 항목(측도공간과의 관계)은 건너뛰어도 됩니다."
    courses:
      - course: analysis-intro
        why: 무한한 합까지 읽으려는 사람을 위한 준비입니다. 실수의 상한, 수열의 극한, 급수의 합을 배웁니다.
        more: [analysis-intro/01, analysis-intro/02, analysis-intro/03, analysis-intro/05]
      - course: discrete-probability
        why: 3단계의 세기로 확률을 구하고, 조건부 확률과 베이즈 정리, 확률변수와 기댓값을 배웁니다. 분산과 큰 수의 법칙은 그다음에 봅니다. 8단원의 확률 생성함수는 멱급수와 미분을 많이 쓰므로 급수와 멱급수 강의를 배운 뒤에 봅니다.
        core: [discrete-probability/01, discrete-probability/02, discrete-probability/03, discrete-probability/04, discrete-probability/05]
        more: [discrete-probability/06, discrete-probability/07, discrete-probability/08]
  - title: 유한 오토마톤과 언어
    note: 오토마타와 형식언어 강의는 먼저 볼 강의의 목록이 길지만, 앞의 세 단원이 그 강의들에서 바로 쓰는 항목은 몇 개뿐입니다. 2단원에서 단어 뒤집기와 준동형을 다루는 항목만 범주론 입문의 모노이드와 자유 모노이드를 인용합니다.
    courses:
      - course: mathematical-logic-intro
        why: 4단계에서 세 항목을 읽었으면 다시 보지 않아도 됩니다. 기호열 항목은 단어가 무엇인지를 정하므로 먼저 읽습니다. 규칙에 대해 닫힌 가장 작은 부분집합과 유일하게 읽히는 닫힘 위의 재귀 정리는 정규표현식을 정의할 때 씁니다.
        more: [mathematical-logic-intro/01]
      - course: automata-and-formal-languages
        why: 정해진 양의 기억만으로 단어를 읽는 기계를 정의하고, 그 기계가 알아보는 언어와 정규표현식이 나타내는 언어가 같다는 것을 증명합니다. 5단원은 문맥자유문법이며, 마지막 항목인 괄호열의 개수만 생성함수와 투표 정리, 카탈란 수를 씁니다.
        core: [automata-and-formal-languages/01, automata-and-formal-languages/02, automata-and-formal-languages/03]
        more: [automata-and-formal-languages/05]
  - title: 순서와 논리 더 보기
    optional: true
    note: 1단계의 관계와 논리를 더 자세히 봅니다.
    courses:
      - course: set-theory-size-order-choice
        why: 2단원이 부분순서와 전순서, 상한, 사전식 순서를 정의합니다. 첫 두 항목은 4단계에서 읽은 것입니다. 1단원은 양쪽으로 단사가 있으면 크기가 같다는 칸토어–베른슈타인 정리를 증명합니다.
        more: [set-theory-size-order-choice/02, set-theory-size-order-choice/01]
      - course: mathematical-logic-intro
        why: 진리표로 하던 판정과 추론의 규칙을 기호열에 관한 정리로 다시 세웁니다. 1단원의 명제 논리식을 먼저 봅니다.
        more: [mathematical-logic-intro/02, mathematical-logic-intro/03]
  - title: 그래프와 조합론 더 보기
    optional: true
    note: 3단계의 그래프와 세기를 잇습니다. 강의 사이에 서로 기대는 곳이 있어 아래의 차례로 놓았습니다.
    courses:
      - course: graph-theory-2
        why: 해밀턴 사이클, 최대 매칭, 생성나무의 개수, 평면성과 오색 정리를 다룹니다. 1단원은 행렬식을 쓰고, 7단원과 8단원은 치환의 궤도를 쓰며 평면성을 그림이 아니라 회전계로 정의합니다. 8단원은 5단원의 켐페 사슬도 씁니다.
        more: [graph-theory-2/01, graph-theory-2/02, graph-theory-2/03, graph-theory-2/05, graph-theory-2/07, graph-theory-2/08]
      - course: algorithms-intro
        why: 그물에서 한 곳에서 다른 곳으로 가장 많이 보내는 문제를 풀고, 그 값이 가장 작은 절단의 용량과 같다는 것을 증명합니다. 6단계에서 본 5단원의 너비 우선 탐색을 씁니다. 이분 그래프의 매칭을 흐름으로 찾는 항목은 그래프 이론 2의 3단원에서 정한 최대 매칭과 증가 경로를 씁니다.
        more: [algorithms-intro/07]
      - course: ramsey-and-probabilistic-method
        why: 비둘기집 원리를 그래프의 색칠로 넓힌 램지 수, 정해진 모양이 없는 그래프의 변의 최대 개수, 기댓값으로 존재를 보이는 방법을 다룹니다. 6단원은 7단계의 이산 확률을 쓰며 다른 강의의 항목도 더 인용합니다.
        more: [ramsey-and-probabilistic-method/01, ramsey-and-probabilistic-method/05, ramsey-and-probabilistic-method/06]
      - course: posets-and-matroids
        why: 1단원에 하세 도형과 선형 확장(위상 정렬)이 있고, 5단원에 무게가 가장 작은 생성나무를 찾는 크러스컬의 알고리즘이 있습니다. 6단계에서 본 위상 정렬을 부분순서의 말로, 가장 가벼운 생성나무를 매트로이드의 말로 다시 봅니다. 5단원은 매트로이드로 증명하므로 4단원을 먼저 봅니다.
        more: [posets-and-matroids/01, posets-and-matroids/04, posets-and-matroids/05]
  - title: 계산의 한계와 다른 알고리즘
    optional: true
    note: 6단계에서는 문제마다 푸는 절차를 찾고 걸음 수를 셌습니다. 앞의 두 강의는 어떤 물음에 답하는 절차가 아예 없을 수 있는지, 있다면 다항 시간에 끝나는 것이 있는지를 묻습니다. 뒤의 두 강의에는 6단계에 없는 알고리즘이 있습니다.
    courses:
      - course: computability-and-incompleteness
        why: 재귀 함수로 계산할 수 있는 함수를 정의하고, 정지 문제에 답하는 재귀 함수가 없다는 것을 증명합니다.
        more: [computability-and-incompleteness/01, computability-and-incompleteness/02, computability-and-incompleteness/03, computability-and-incompleteness/04, computability-and-incompleteness/05]
      - course: computational-complexity-intro
        why: 튜링 기계의 걸음 수로 시간을 재고 P와 NP, NP 완전 문제를 정의합니다. 1단원의 마지막 항목은 오토마타와 형식언어 8단원의 계수기 기계와 재귀 함수를 쓰고, 8단원의 불 회로는 앞 단원들을 배운 뒤에 봅니다.
        more: [computational-complexity-intro/01, computational-complexity-intro/02, computational-complexity-intro/03, computational-complexity-intro/04, computational-complexity-intro/05, computational-complexity-intro/08]
      - course: tropical-geometry-intro
        why: 더하기를 최솟값으로, 곱하기를 더하기로 바꾼 행렬의 거듭제곱으로 무게가 있는 유향그래프에서 모든 두 꼭짓점 사이의 최단 경로를 한꺼번에 구합니다. 6단계의 데이크스트라와 벨만–포드의 알고리즘은 한 꼭짓점에서 시작하는 최단 경로를 구합니다. 2단원을 보기 전에 1단원의 첫 항목인 열대 반환을 읽습니다. 유향그래프는 계산 복잡도 입문 3단원의 첫 항목에서 정의합니다.
        more: [tropical-geometry-intro/02]
      - course: primality-and-factoring
        why: 1단원에서 유클리드 호제법의 걸음 수와 반복 제곱의 곱셈 횟수를 셉니다. 3단원은 확률을 쓰는 소수 판정인 밀러–라빈 판정입니다. 정수론 2의 여러 단원을 인용합니다.
        more: [primality-and-factoring/01, primality-and-factoring/02, primality-and-factoring/03]
  - title: 부호와 암호
    optional: true
    note: 정수와 세기, 확률이 쓰이는 곳입니다. 세 강의 모두 이 길잡이에 없는 단원을 더 인용하므로 각 강의 소개의 먼저 볼 강의를 확인합니다.
    courses:
      - course: coding-theory
        why: 보낸 단어의 몇 자리가 바뀌어도 알아내거나 고칠 수 있는 부호를 다룹니다. 1단원이 해밍 거리와 정정 능력이고, 6단원의 해밍 부호는 2단원부터 5단원까지의 선형 부호를 씁니다.
        more: [coding-theory/01, coding-theory/02, coding-theory/03, coding-theory/04, coding-theory/05, coding-theory/06]
      - course: information-theory-intro
        why: 자주 나오는 글자에 짧은 단어를 주는 접두 부호를 다루고, 허프만 부호의 평균 길이가 가장 짧다는 것을 증명합니다. 엔트로피를 정의하는 1단원을 먼저 봅니다.
        more: [information-theory-intro/01, information-theory-intro/04]
      - course: cryptography-intro
        why: 1단원의 완전 비밀성과 일회용 암호표는 이산 확률과 군의 정의를 씁니다. RSA 함수가 있는 7단원은 3단원과 6단원의 정의와 소인수분해 알고리즘의 항목을 씁니다.
        more: [cryptography-intro/01, cryptography-intro/07]
topics:
  - topic: 명제와 논리
    units: [language-of-math/01]
    items: [logical-connectives, conditional-statement, logical-equivalence]
  - topic: 진리표로 하는 판정과 추론 규칙
    units: [mathematical-logic-intro/02, mathematical-logic-intro/03]
    items: [tautology-is-decided-by-finitely-many-assignments, natural-deduction-propositional]
    note: 논리식을 기호열로 정의한 뒤의 이야기입니다.
  - topic: 집합과 집합 연산
    units: [language-of-math/02]
    items: [set-operations, power-set, de-morgan-laws-sets]
  - topic: 한정 기호
    units: [language-of-math/03]
    items: [quantifiers, negation-of-quantified-statements]
  - topic: 증명 기법
    units: [language-of-math/04]
    items: [direct-proof, proof-by-contrapositive, proof-by-contradiction]
  - topic: 수학적 귀납법
    units: [language-of-math/05]
    items: [mathematical-induction, strong-induction]
  - topic: 구조적 귀납법과 재귀적 정의
    units: [boolean-algebra-and-relations/02, mathematical-logic-intro/01]
    items: [structural-induction, parenthesized-expression, functions-on-parenthesized-expressions, closure-under-operations]
  - topic: 정렬 원리
    units: [number-theory-intro/01]
    items: [well-ordering-principle]
  - topic: 관계와 동치관계
    units: [language-of-math/06]
    items: [properties-of-relations, equivalence-relation, equivalence-classes-form-a-partition]
  - topic: 관계의 합성과 행렬
    units: [boolean-algebra-and-relations/01]
    items: [composition-of-relations, powers-of-a-relation, matrix-of-a-relation]
  - topic: 추이 폐포와 와셜의 알고리즘
    units: [boolean-algebra-and-relations/01]
    items: [reflexive-and-symmetric-closure, transitive-closure, warshall-algorithm, generated-equivalence-relation]
  - topic: 부분순서와 하세 도형
    units: [set-theory-size-order-choice/02, posets-and-matroids/01]
    items: [partial-order, covering-relation-and-hasse-diagram]
  - topic: 위상 정렬
    units: [algorithms-intro/05, posets-and-matroids/01]
    items: [topological-sort, cycle-detection-by-dfs, linear-extension]
    note: 유향그래프에서는 위상 정렬, 유한 부분순서집합에서는 선형 확장이라는 이름으로 있습니다.
  - topic: 불 대수
    units: [boolean-algebra-and-relations/03]
    items: [boolean-algebra, laws-of-boolean-algebra, duality-in-boolean-algebras, structure-of-finite-boolean-algebras]
  - topic: 불 함수와 표준형, NAND
    units: [boolean-algebra-and-relations/04]
    items: [boolean-function, minterm-and-maxterm-normal-forms, functionally-complete-set, nand-and-nor-are-complete]
  - topic: 논리회로의 간소화와 카르노 맵
    units: [boolean-algebra-and-relations/05]
    items: [minimal-sum-of-products, karnaugh-map, quine-mccluskey-method, circuit-simplification-examples]
  - topic: 함수
    units: [language-of-math/07]
    items: [injective-surjective-bijective, function-composition, inverse-function]
  - topic: 재귀로 정하는 함수와 수열
    units: [analysis-intro/03]
    items: [recursion-theorem]
  - topic: 집합의 크기와 가산집합
    units: [language-of-math/08, set-theory-size-order-choice/01]
    items: [countably-infinite-set, cantors-theorem, cantor-bernstein-theorem]
  - topic: 세기의 원리
    units: [combinatorics-and-graphs/01]
    items: [counting-by-fibres, double-counting, number-of-functions]
    note: 덧셈 원리와 곱의 원리입니다.
  - topic: 순열과 조합, 중복조합
    units: [combinatorics-and-graphs/01, combinatorics-and-graphs/02]
    items: [number-of-injections, combinations-and-permutations, number-of-multisets]
  - topic: 이항계수와 이항정리
    units: [polynomials-fields-and-galois/01, combinatorics-and-graphs/02]
    items: [binomial-coefficient, binomial-theorem, binomial-coefficient-identities]
    note: 이항정리는 가환환에서 진술되어 있습니다. 수의 식으로 읽으면 됩니다.
  - topic: 비둘기집 원리
    units: [language-of-math/09, combinatorics-and-graphs/03]
    items: [pigeonhole-principle, generalized-pigeonhole-principle, pigeonhole-examples]
  - topic: 포함배제 원리와 교란순열
    units: [combinatorics-and-graphs/03]
    items: [inclusion-exclusion-principle, number-of-surjections, derangement]
  - topic: 스털링 수와 벨 수
    units: [combinatorics-and-graphs/09]
    items: [stirling-number-of-the-second-kind, surjections-and-stirling-numbers, stirling-number-of-the-first-kind, bell-number]
    note: 집합을 조각으로 나누는 방법의 수와 동치관계의 수입니다.
  - topic: 점화식
    units: [combinatorics-and-graphs/04]
    items: [first-order-linear-recurrence, linear-recurrence-distinct-roots, counting-with-recurrences]
    note: 앞의 한 항이나 두 항으로 다음 항을 정하는 선형 점화식입니다.
  - topic: 분할 정복 점화식과 마스터 정리
    units: [algorithms-intro/02]
    items: [tower-of-hanoi, divide-and-conquer-recurrence, master-theorem, divide-and-conquer-examples]
  - topic: 피보나치 수
    units: [combinatorics-and-graphs/04]
    items: [fibonacci-numbers, binet-formula]
  - topic: 생성함수
    units: [combinatorics-and-graphs/05]
    items: [generating-function, generating-function-of-linear-recurrence, counting-with-generating-functions]
  - topic: 카탈란 수와 괄호열
    units: [algorithms-intro/04, automata-and-formal-languages/05, representation-theory-of-symmetric-groups/06]
    items: [number-of-binary-trees, counting-balanced-words, hook-length-formula-examples]
    note: 이진 나무의 개수와 올바른 괄호열의 개수가 같은 점화식을 따릅니다.
  - topic: 그래프의 기초
    units: [combinatorics-and-graphs/06]
    items: [graph, degree-and-handshake-lemma, graph-isomorphism]
  - topic: 경로와 연결, 이분 그래프
    units: [combinatorics-and-graphs/06, combinatorics-and-graphs/08]
    items: [walk-and-path-in-a-graph, components-of-a-graph, bipartite-iff-no-odd-cycle]
  - topic: 유향그래프와 도달 가능성
    units: [computational-complexity-intro/03, algorithms-intro/05]
    items: [codes-of-graphs-and-reachability, distance-in-a-digraph, strongly-connected-components]
    note: 첫 항목에서 유향그래프를 정의합니다. 그 정의와 진술의 (1)만 읽으면 뒤의 두 항목을 볼 수 있습니다.
  - topic: 너비 우선 탐색과 깊이 우선 탐색
    units: [algorithms-intro/05]
    items: [adjacency-list, breadth-first-search, depth-first-search, nesting-of-dfs-intervals]
  - topic: 인접행렬
    units: [spectral-graph-theory/01]
    items: [adjacency-matrix-and-walks]
  - topic: 나무와 생성나무
    units: [combinatorics-and-graphs/07, graph-theory-2/01]
    items: [characterizations-of-trees, spanning-tree, cayley-formula]
  - topic: 이진 나무와 순회
    units: [algorithms-intro/04]
    items: [binary-tree, binary-tree-traversal, binary-tree-from-traversals, size-and-height-of-a-binary-tree]
  - topic: 최소 생성나무
    units: [algorithms-intro/06, posets-and-matroids/05]
    items: [prim-algorithm, kruskal-algorithm, greedy-algorithm-and-matroids]
    note: 프림의 알고리즘은 그래프의 말로, 크러스컬의 알고리즘은 매트로이드로 증명합니다.
  - topic: 최단 경로
    units: [algorithms-intro/06, tropical-geometry-intro/02]
    items: [weighted-digraph-and-shortest-walks, dijkstra-algorithm, bellman-ford-algorithm, kleene-star-of-a-tropical-matrix]
    note: 마지막 항목은 모든 두 꼭짓점 사이의 최단 경로를 행렬로 구합니다.
  - topic: 최대 흐름과 최소 절단
    units: [algorithms-intro/07]
    items: [flow-network, max-flow-min-cut-theorem, ford-fulkerson-algorithm, edmonds-karp-algorithm]
  - topic: 오일러 회로와 해밀턴 사이클
    units: [combinatorics-and-graphs/08, graph-theory-2/02]
    items: [euler-circuit-theorem, hamiltonian-cycle, dirac-theorem]
  - topic: 그래프의 색칠
    units: [combinatorics-and-graphs/08, graph-theory-2/05, graph-theory-2/06]
    items: [graph-coloring, brooks-theorem, edge-coloring]
  - topic: 평면 그래프와 오일러 공식
    units: [graph-theory-2/07, graph-theory-2/08, plane-topology/06, plane-topology/07]
    items: [planar-rotation-system, five-color-theorem, euler-formula-for-drawings]
    note: 그래프 이론 2는 평면성을 회전계로 정의합니다. 평면에 그린 그림으로 보는 것은 해석학을 많이 쓰는 뒤 강의에 있습니다.
  - topic: 매칭
    units: [combinatorics-and-graphs/08, graph-theory-2/03, algorithms-intro/07]
    items: [matching-and-hall-theorem, berge-theorem, konig-matching-theorem, bipartite-matching-by-max-flow]
  - topic: 램지 수
    units: [ramsey-and-probabilistic-method/01]
    items: [ramsey-number, small-ramsey-numbers]
  - topic: 나눗셈과 최대공약수
    units: [number-theory-intro/01]
    items: [division-theorem, euclidean-algorithm, bezout-identity]
  - topic: 소수와 소인수분해
    units: [number-theory-intro/02]
    items: [fundamental-theorem-of-arithmetic, infinitely-many-primes]
  - topic: 합동식과 중국인의 나머지 정리
    units: [number-theory-intro/03]
    items: [congruence-arithmetic, inverse-modulo-n, chinese-remainder-theorem]
  - topic: 오일러 정리와 페르마의 소정리
    units: [number-theory-intro/04]
    items: [euler-phi-function, euler-theorem, fermats-little-theorem]
  - topic: RSA와 공개 열쇠 암호
    units: [cryptography-intro/07, primality-and-factoring/07]
    items: [public-key-encryption, rsa-function, power-map-on-squarefree-modulus]
    note: 거듭제곱을 되돌리는 계산만 보려면 마지막 항목을 봅니다.
  - topic: 소수 판정
    units: [primality-and-factoring/03]
    items: [miller-rabin-test]
  - topic: 이산 확률과 균등 분포
    units: [discrete-probability/01, discrete-probability/02]
    items: [discrete-probability-space, uniform-distribution, birthday-problem]
  - topic: 조건부 확률과 베이즈 정리
    units: [discrete-probability/03]
    items: [conditional-probability, bayes-theorem, independent-events]
  - topic: 확률변수와 이항분포
    units: [discrete-probability/04]
    items: [random-variable-and-its-distribution, binomial-distribution]
  - topic: 기댓값과 분산
    units: [discrete-probability/05, discrete-probability/06]
    items: [linearity-of-expectation, expectation-by-indicators, variance]
  - topic: 유한 오토마톤과 정규언어
    units: [automata-and-formal-languages/01, automata-and-formal-languages/02, automata-and-formal-languages/03]
    items: [deterministic-finite-automaton, kleenes-theorem, pumping-lemma-for-regular-languages]
  - topic: 문법
    units: [automata-and-formal-languages/05]
    items: [context-free-grammar, derivation-tree, right-linear-grammars]
  - topic: 튜링 기계와 정지 문제
    units: [computational-complexity-intro/01, computability-and-incompleteness/05]
    items: [turing-machine, halting-problem]
    note: 정지 문제는 재귀 함수의 말로 증명합니다.
  - topic: 계산 복잡도, P와 NP
    units: [computational-complexity-intro/03, computational-complexity-intro/04, computational-complexity-intro/05]
    items: [class-np, np-complete-language, cook-levin-theorem]
  - topic: 불 회로
    units: [computational-complexity-intro/08]
    items: [boolean-circuit]
    note: 회로의 크기를 튜링 기계의 걸음 수와 견줍니다. 불 함수를 식으로 적고 줄이는 일은 이 표의 '불 함수와 표준형, NAND'와 '논리회로의 간소화와 카르노 맵'에 있습니다.
  - topic: O 표기와 함수의 크기
    units: [algorithms-intro/01]
    items: [asymptotic-notation, growth-of-powers-and-exponentials, integer-logarithm]
  - topic: 알고리즘의 걸음 수
    units: [algorithms-intro/01, primality-and-factoring/01]
    items: [algorithm-and-step-count, step-count-examples, euclidean-algorithm-step-count, power-by-repeated-squaring-in-a-ring]
  - topic: 이진 탐색과 정렬
    units: [algorithms-intro/03]
    items: [binary-search, merge-sort, quicksort, comparison-sorting-lower-bound]
  - topic: 이진 탐색 나무와 힙
    units: [algorithms-intro/04]
    items: [binary-search-tree, binary-heap, heap-sort]
  - topic: 큰 수의 곱셈
    units: [algorithms-intro/02]
    items: [karatsuba-multiplication]
  - topic: 접두 부호와 허프만 부호
    units: [information-theory-intro/04]
    items: [prefix-codes-and-unique-decodability, huffman-coding]
  - topic: 오류 정정 부호
    units: [coding-theory/01, coding-theory/06]
    items: [hamming-distance, error-detecting-and-correcting-capability, hamming-code]
gaps:
  - topic: 동적 계획법
    note: 작은 문제의 답을 표에 적어 두고 다시 쓰는 방법을 이 이름으로 가르치는 항목은 없습니다. 같은 생각으로 읽을 수 있는 것은 관계의 폐포와 불 대수 1단원의 와셜의 알고리즘과 알고리즘 입문 6단원의 벨만–포드 알고리즘입니다.
  - topic: 빠른 푸리에 변환
    note: 이것으로 다항식이나 큰 수를 곱하는 방법은 없습니다. 큰 수를 빠르게 곱하는 방법으로는 알고리즘 입문 2단원에 카라추바 곱셈이 있습니다.
  - topic: 균형을 맞추는 탐색 나무
    note: AVL 나무나 레드–블랙 나무처럼 높이를 낮게 지키는 나무는 없습니다. 알고리즘 입문 4단원은 균형을 맞추지 않는 이진 탐색 나무를 다루고, 값을 넣는 모든 차례에 대한 비교 횟수의 평균을 구합니다.
  - topic: 외판원 문제
    note: 모든 곳을 한 번씩 들르는 가장 가벼운 길을 찾는 문제는 없습니다. 무게가 없는 해밀턴 사이클은 그래프 이론 2의 2단원에, 그것이 있는지 묻는 문제가 NP 완전이라는 것은 계산 복잡도 입문 5단원에 있습니다.
  - topic: 그레이 부호
    note: 한 자리만 바꾸어 가며 0과 1의 열을 모두 늘어놓는 방법을 따로 다루는 항목은 없습니다. 카르노 맵이 두 자리의 경우인 00, 01, 11, 10의 차례를 씁니다.
  - topic: 출력이 있는 유한 상태 기계
    note: 밀리 기계와 무어 기계는 없습니다. 오토마타와 형식언어의 유한 오토마톤은 단어를 받아들이는지만 답합니다.
updated: 2027-01-02
---

이 길잡이는 새 강의가 아니라, 이미 있는 강의의 단원을 이산수학을 공부하는 순서로 묶은 것입니다. 1단계부터 8단계까지 "꼭 볼 단원"을 차례로 보면 됩니다. 단원을 열어 그 안의 항목을 위에서부터 읽고, 다음 단원은 항목 아래의 버튼이 아니라 이 쪽으로 돌아와서 고르세요. 강의를 오가거나 단원을 건너뛰는 곳이 있습니다. "선택"이라고 적힌 단계는 관심에 따라 골라 봅니다.

3단계부터는 아직 배우지 않은 강의의 항목이 증명에 나옵니다. 세기와 그래프에서 자주 나오는 것은 [[recursion-theorem|재귀 정리]], [[disjoint-union-count|서로소인 합집합의 원소의 개수]], [[binomial-coefficient|이항계수]], [[real-number-arithmetic|실수의 계산 법칙]], [[order-properties-of-reals|실수의 순서의 성질]]입니다. 이 다섯 항목을 먼저 읽어 두세요. 합의 기호는 [[finite-sums-in-a-ring|환의 유한 합]]을 인용하지만, 3단계에서는 정수나 실수를 차례로 더한 것으로 읽으면 됩니다. 그 밖의 항목은 만났을 때 링크를 열어 진술만 확인하고 돌아와도 됩니다. 증명의 모든 근거를 끝까지 따라가고 싶다면 각 강의 소개의 "먼저" 목록을 따르세요.

6단계의 알고리즘 단원들은 몇 항목을 더 씁니다. [[floor-function|바닥 함수]], [[power-of-a-real-number|실수의 거듭제곱]], [[finite-sum-of-reals|실수의 유한 합]], [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]], [[partial-order|부분순서와 전순서]]를 먼저 읽으세요. 그래프를 다루는 5단원과 6단원에서는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 "유향그래프" 문단과 진술의 (1)도 필요합니다. 그 항목의 나머지에 나오는 부호와 튜링 기계는 읽지 않아도 됩니다.

찾는 주제가 정해져 있으면 아래의 "주제로 찾기" 표를 쓰세요. 이산수학이나 알고리즘 교재에서 볼 수 있지만 이 사이트에 아직 없는 것은 맨 아래 "아직 없는 것"에 적었습니다.
