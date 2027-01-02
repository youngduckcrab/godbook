# 표기와 약속

작성자, 검토자, 출처 준비자가 모두 읽는다. 이 사이트에서 이미 정해진 것을 모아 둔 문서다. 정확한 문구는 해당 항목의 `:::statement`가 기준이다. 여기 적힌 것과 항목이 다르면 항목이 맞고, 이 문서를 고쳐야 한다.

이 문서에는 **모든 강의에 통하는 것**만 있고, 강의마다의 표기·용어·번호로 인용하는 사실은 `docs/conventions/` 에 강의별 파일로 나뉘어 있다.

## 무엇을 읽나

1. 이 문서를 처음부터 끝까지 읽는다.
2. 맡은 강의의 파일을 읽는다. 새 강의라 파일이 없으면 건너뛴다.
3. 지시문이 정해 준 선행 강의의 파일을 읽는다. 지시문에 없으면 맡은 항목이 직접 인용하는 강의의 것을 읽는다.
4. 나머지는 통독하지 않고 검색한다. 표의 한 줄과 문단 하나가 각각 한 줄이므로 검색 결과 한 줄이 곧 설명 전부다. **새 이름이나 기호를 정하기 전에는 반드시 전체를 검색한다** — 겹치는 것은 다른 강의의 파일에 있을 수 있다.

```bash
grep -rn '<이름이나 기호>' docs/conventions.md docs/conventions/
```

| 파일 | 내용 | 누가 읽나 |
|---|---|---|
| [`missing-tools.md`](conventions/missing-tools.md) | 이 사이트에 항목이 없어 증명에서 말없이 쓰면 안 되는 것 | 지휘자와 출처 준비자는 전부. 작성자는 쓰려는 도구를 검색 |
| [`sources.md`](conventions/sources.md) | 출처마다의 쪽수 대응과 주의할 점 | 모두 자기가 쓰는 출처의 줄만 |

| 강의 | 파일 |
|---|---|
| 수학의 언어 | 이 문서에 있다 |
| 해석학 입문 | [`analysis-intro.md`](conventions/analysis-intro.md) |
| 선형대수 | [`linear-algebra.md`](conventions/linear-algebra.md) |
| 정수론 입문 | 이 문서에 있다 |
| 집합론 기초: 크기, 정렬, 선택 | [`set-theory-size-order-choice.md`](conventions/set-theory-size-order-choice.md) |
| 추상대수 | [`abstract-algebra.md`](conventions/abstract-algebra.md) |
| 선형대수 2 | [`linear-algebra-2.md`](conventions/linear-algebra-2.md) |
| 수리논리 입문 | [`mathematical-logic-intro.md`](conventions/mathematical-logic-intro.md) |
| 위상수학 입문 | [`topology-intro.md`](conventions/topology-intro.md) |
| 군의 작용과 실로우 정리 | [`group-actions-and-sylow.md`](conventions/group-actions-and-sylow.md) |
| 선형대수 3 | [`linear-algebra-3.md`](conventions/linear-algebra-3.md) |
| 리만 적분 | [`riemann-integral.md`](conventions/riemann-integral.md) |
| 거리공간과 완비성 | [`metric-spaces-and-completeness.md`](conventions/metric-spaces-and-completeness.md) |
| 다항식환과 체 | [`polynomials-fields-and-galois.md`](conventions/polynomials-fields-and-galois.md) |
| 선형대수 4 | [`linear-algebra-4.md`](conventions/linear-algebra-4.md) |
| 급수와 멱급수 | [`series-and-power-series.md`](conventions/series-and-power-series.md) |
| 복소 선형대수 | [`complex-linear-algebra.md`](conventions/complex-linear-algebra.md) |
| 복소수 | [`complex-numbers.md`](conventions/complex-numbers.md) |
| 르베그 적분과 측도론 | [`lebesgue-integration.md`](conventions/lebesgue-integration.md) |
| 복소해석 | [`complex-analysis.md`](conventions/complex-analysis.md) |
| 정수론 2 | [`number-theory-2.md`](conventions/number-theory-2.md) |
| 군론 2 | [`group-theory-2.md`](conventions/group-theory-2.md) |
| 위상수학 2 | [`topology-2.md`](conventions/topology-2.md) |
| 조합론과 그래프 이론 | [`combinatorics-and-graphs.md`](conventions/combinatorics-and-graphs.md) |
| 이상적분 | [`improper-integrals.md`](conventions/improper-integrals.md) |
| 다변수 해석학 | [`multivariable-analysis.md`](conventions/multivariable-analysis.md) |
| 환론 2 | [`ring-theory-2.md`](conventions/ring-theory-2.md) |
| 이산 확률 | [`discrete-probability.md`](conventions/discrete-probability.md) |
| 가군과 유클리드 정역 위의 구조 정리 | [`modules-over-euclidean-domains.md`](conventions/modules-over-euclidean-domains.md) |
| 다변수 해석학 2 | [`multivariable-analysis-2.md`](conventions/multivariable-analysis-2.md) |
| 정수론 3 | [`number-theory-3.md`](conventions/number-theory-3.md) |
| 그래프 이론 2 | [`graph-theory-2.md`](conventions/graph-theory-2.md) |
| 상미분방정식 입문 | [`ordinary-differential-equations.md`](conventions/ordinary-differential-equations.md) |
| 푸리에 급수 | [`fourier-series.md`](conventions/fourier-series.md) |
| 유한군의 표현론 | [`representation-theory-of-finite-groups.md`](conventions/representation-theory-of-finite-groups.md) |
| 체론 2: 작도와 원분다항식 | [`field-theory-2.md`](conventions/field-theory-2.md) |
| 벡터 미적분 | [`vector-calculus.md`](conventions/vector-calculus.md) |
| 마르코프 연쇄 | [`markov-chains.md`](conventions/markov-chains.md) |
| 호모토피와 기본군 | [`homotopy-and-fundamental-group.md`](conventions/homotopy-and-fundamental-group.md) |
| 복소해석 2 | [`complex-analysis-2.md`](conventions/complex-analysis-2.md) |
| 해석적 정수론 입문 | [`analytic-number-theory-intro.md`](conventions/analytic-number-theory-intro.md) |
| 곡선의 미분기하 | [`differential-geometry-of-curves.md`](conventions/differential-geometry-of-curves.md) |
| 대수적 정수론 입문: 이차 수체 | [`quadratic-number-fields.md`](conventions/quadratic-number-fields.md) |
| 스털링 공식과 드무아브르–라플라스 정리 | [`stirling-and-de-moivre-laplace.md`](conventions/stirling-and-de-moivre-laplace.md) |
| 단체 호몰로지 입문 | [`simplicial-homology.md`](conventions/simplicial-homology.md) |
| 곡면의 미분기하 | [`differential-geometry-of-surfaces.md`](conventions/differential-geometry-of-surfaces.md) |
| 디리클레 정리: 등차수열 속의 소수 | [`dirichlet-theorem.md`](conventions/dirichlet-theorem.md) |
| 계산 가능성과 불완전성 정리 | [`computability-and-incompleteness.md`](conventions/computability-and-incompleteness.md) |
| 부호 이론 | [`coding-theory.md`](conventions/coding-theory.md) |
| 유한군의 표현론 2 | [`representation-theory-2.md`](conventions/representation-theory-2.md) |
| 범주론 입문 | [`category-theory-intro.md`](conventions/category-theory-intro.md) |
| 소수 정리 | [`prime-number-theorem.md`](conventions/prime-number-theorem.md) |
| 단체 호몰로지 2: 위상 불변성과 브라우어 고정점 정리 | [`simplicial-homology-2.md`](conventions/simplicial-homology-2.md) |
| 볼록집합과 선형계획법 | [`convexity-and-linear-programming.md`](conventions/convexity-and-linear-programming.md) |
| 그뢰브너 기저와 다항식 연립방정식 | [`groebner-bases.md`](conventions/groebner-bases.md) |
| 계산 가능성 2: 환원, 산술 위계, 제2 불완전성 정리 | [`computability-2.md`](conventions/computability-2.md) |
| 중심극한정리 | [`central-limit-theorem.md`](conventions/central-limit-theorem.md) |
| 타원곡선 입문 | [`elliptic-curves-intro.md`](conventions/elliptic-curves-intro.md) |
| 행렬군과 리 대수 입문 | [`matrix-groups-and-lie-algebras.md`](conventions/matrix-groups-and-lie-algebras.md) |
| p진수 입문 | [`p-adic-numbers.md`](conventions/p-adic-numbers.md) |
| 자유군과 피복 공간 | [`free-groups-and-covering-spaces.md`](conventions/free-groups-and-covering-spaces.md) |
| 푸리에 변환과 제타 함수의 함수 방정식 | [`fourier-transform-and-zeta.md`](conventions/fourier-transform-and-zeta.md) |
| 미분형식과 스토크스 정리 | [`differential-forms-and-stokes.md`](conventions/differential-forms-and-stokes.md) |
| 정보이론 입문 | [`information-theory-intro.md`](conventions/information-theory-intro.md) |
| 램지 이론과 확률론적 방법 | [`ramsey-and-probabilistic-method.md`](conventions/ramsey-and-probabilistic-method.md) |
| 모듈러 형식 입문 | [`modular-forms-intro.md`](conventions/modular-forms-intro.md) |
| 이차형식과 하세–민코프스키 정리 | [`quadratic-forms-and-hasse-minkowski.md`](conventions/quadratic-forms-and-hasse-minkowski.md) |
| 무리수와 초월수 | [`transcendental-numbers.md`](conventions/transcendental-numbers.md) |
| 대수적 정수론 2: 일반 수체 | [`number-fields.md`](conventions/number-fields.md) |
| 대수곡선 입문: 종결식과 베주 정리 | [`plane-algebraic-curves.md`](conventions/plane-algebraic-curves.md) |
| 힐베르트 공간과 함수해석 입문 | [`hilbert-spaces-intro.md`](conventions/hilbert-spaces-intro.md) |
| 편미분방정식 입문 | [`partial-differential-equations.md`](conventions/partial-differential-equations.md) |
| 복소해석 3: 등각사상과 리만 사상 정리 | [`complex-analysis-3.md`](conventions/complex-analysis-3.md) |
| 대칭군의 표현론 | [`representation-theory-of-symmetric-groups.md`](conventions/representation-theory-of-symmetric-groups.md) |
| 게임이론 입문 | [`game-theory-intro.md`](conventions/game-theory-intro.md) |
| 동역학계 입문 | [`dynamical-systems-intro.md`](conventions/dynamical-systems-intro.md) |
| 수치해석 입문 | [`numerical-analysis-intro.md`](conventions/numerical-analysis-intro.md) |
| 매듭 이론 입문 | [`knot-theory-intro.md`](conventions/knot-theory-intro.md) |
| 랜덤워크와 전기회로망 | [`random-walks-and-electric-networks.md`](conventions/random-walks-and-electric-networks.md) |
| 소수 판정과 소인수분해 알고리즘 | [`primality-and-factoring.md`](conventions/primality-and-factoring.md) |
| 스펙트럼 그래프 이론 | [`spectral-graph-theory.md`](conventions/spectral-graph-theory.md) |
| 쌍곡기하 입문 | [`hyperbolic-geometry-intro.md`](conventions/hyperbolic-geometry-intro.md) |
| 모형론 입문 | [`model-theory-intro.md`](conventions/model-theory-intro.md) |
| 정수 분할과 q-급수 | [`partitions-and-q-series.md`](conventions/partitions-and-q-series.md) |
| 군론 3: 반직곱과 정규열 | [`group-theory-3.md`](conventions/group-theory-3.md) |
| 조르당 곡선 정리와 평면의 위상 | [`plane-topology.md`](conventions/plane-topology.md) |
| 유클리드 평면기하 | [`euclidean-geometry.md`](conventions/euclidean-geometry.md) |
| 평면과 공간의 대칭 | [`symmetry-of-plane-and-space.md`](conventions/symmetry-of-plane-and-space.md) |
| 덧셈 조합론 | [`additive-combinatorics-intro.md`](conventions/additive-combinatorics-intro.md) |
| 변분법 입문 | [`calculus-of-variations-intro.md`](conventions/calculus-of-variations-intro.md) |
| 리 대수와 근계 | [`lie-algebras-and-root-systems.md`](conventions/lie-algebras-and-root-systems.md) |
| 오토마타와 형식언어 | [`automata-and-formal-languages.md`](conventions/automata-and-formal-languages.md) |
| 반사군과 콕세터 군 | [`coxeter-groups.md`](conventions/coxeter-groups.md) |
| 가환대수 입문 | [`commutative-algebra-intro.md`](conventions/commutative-algebra-intro.md) |
| 부분순서집합과 매트로이드 | [`posets-and-matroids.md`](conventions/posets-and-matroids.md) |
| 볼록다포체와 격자점 세기 | [`convex-polytopes-and-lattice-points.md`](conventions/convex-polytopes-and-lattice-points.md) |
| 양자 정보와 양자 계산 입문 | [`quantum-information-intro.md`](conventions/quantum-information-intro.md) |
| 가군 2: 텐서곱과 외대수 | [`modules-2.md`](conventions/modules-2.md) |
| 계산 복잡도 입문 | [`computational-complexity-intro.md`](conventions/computational-complexity-intro.md) |
| 블록 설계와 유한기하 | [`block-designs-and-finite-geometry.md`](conventions/block-designs-and-finite-geometry.md) |
| 볼록 최적화 입문 | [`convex-optimization-intro.md`](conventions/convex-optimization-intro.md) |
| 에르고딕 이론 입문 | [`ergodic-theory-intro.md`](conventions/ergodic-theory-intro.md) |
| 수리통계학 입문 | [`mathematical-statistics-intro.md`](conventions/mathematical-statistics-intro.md) |
| 격자와 수의 기하 | [`geometry-of-numbers-intro.md`](conventions/geometry-of-numbers-intro.md) |
| 비가환환과 반단순 대수 입문 | [`noncommutative-algebra-intro.md`](conventions/noncommutative-algebra-intro.md) |
| 확률과정 입문 | [`stochastic-processes-intro.md`](conventions/stochastic-processes-intro.md) |
| 대수기하 입문 | [`algebraic-varieties-intro.md`](conventions/algebraic-varieties-intro.md) |
| 프랙털 기하 입문 | [`fractal-geometry-intro.md`](conventions/fractal-geometry-intro.md) |
| 집합론 2: 서수와 기수 | [`set-theory-2.md`](conventions/set-theory-2.md) |
| 군 코호몰로지 입문 | [`group-cohomology-intro.md`](conventions/group-cohomology-intro.md) |
| 미분위상 입문 | [`differential-topology-intro.md`](conventions/differential-topology-intro.md) |
| 람다 계산과 유형론 입문 | [`lambda-calculus-and-types-intro.md`](conventions/lambda-calculus-and-types-intro.md) |
| 미분체와 초등함수로 적분하기 | [`differential-fields-and-elementary-integration.md`](conventions/differential-fields-and-elementary-integration.md) |
| 퀴버의 표현론 입문 | [`quiver-representations-intro.md`](conventions/quiver-representations-intro.md) |
| 고전역학의 수학 | [`classical-mechanics-intro.md`](conventions/classical-mechanics-intro.md) |
| 통계역학과 스며들기 입문 | [`statistical-mechanics-intro.md`](conventions/statistical-mechanics-intro.md) |
| 암호론 입문 | [`cryptography-intro.md`](conventions/cryptography-intro.md) |
| 제어 이론 입문 | [`control-theory-intro.md`](conventions/control-theory-intro.md) |
| 열대기하 입문 | [`tropical-geometry-intro.md`](conventions/tropical-geometry-intro.md) |
| 특수함수 입문 | [`special-functions-intro.md`](conventions/special-functions-intro.md) |
| 수리생물학 입문 | [`mathematical-biology-intro.md`](conventions/mathematical-biology-intro.md) |
| 특수상대성이론의 수학 | [`special-relativity-intro.md`](conventions/special-relativity-intro.md) |
| 리만 기하 입문 | [`riemannian-geometry-intro.md`](conventions/riemannian-geometry-intro.md) |
| 약해와 소볼레프 공간 입문 | [`sobolev-spaces-intro.md`](conventions/sobolev-spaces-intro.md) |
| 위상미분 입문 | [`topological-derivative-intro.md`](conventions/topological-derivative-intro.md) |
| 학습이론 입문 | [`learning-theory-intro.md`](conventions/learning-theory-intro.md) |
| 수리금융 입문 | [`mathematical-finance-intro.md`](conventions/mathematical-finance-intro.md) |
| 함수해석 | [`functional-analysis.md`](conventions/functional-analysis.md) |
| 측도론적 확률론 | [`measure-theoretic-probability.md`](conventions/measure-theoretic-probability.md) |
| 매끄러운 다양체 | [`smooth-manifolds.md`](conventions/smooth-manifolds.md) |
| 대수적 위상수학 | [`algebraic-topology.md`](conventions/algebraic-topology.md) |
| 라플라스 방정식과 푸아송 방정식 | [`laplace-and-poisson-equations.md`](conventions/laplace-and-poisson-equations.md) |
| 열방정식 | [`heat-equation.md`](conventions/heat-equation.md) |
| 파동방정식 | [`wave-equation.md`](conventions/wave-equation.md) |
| 슈뢰딩거 방정식 | [`schrodinger-equation.md`](conventions/schrodinger-equation.md) |
| 1계 방정식과 보존법칙 | [`conservation-laws-and-hamilton-jacobi.md`](conventions/conservation-laws-and-hamilton-jacobi.md) |
| 반응확산 방정식 | [`reaction-diffusion-equations.md`](conventions/reaction-diffusion-equations.md) |
| 알고리즘 입문 | [`algorithms-intro.md`](conventions/algorithms-intro.md) |
| 관계의 폐포와 불 대수 | [`boolean-algebra-and-relations.md`](conventions/boolean-algebra-and-relations.md) |

글 속의 '위 "○○" 줄', '아래 "○○" 줄'은 같은 파일 안의 줄이다. 파일 안에 없으면 줄의 이름으로 전체를 검색한다.

## 새로 적을 곳

- 강의 하나의 표기·용어·번호로 인용하는 사실은 그 강의의 파일에 적는다. 새 강의는 파일을 새로 만들고 위 표에 한 줄을 더한다.
- 여러 강의에 통하는 약속만 이 문서에 적는다. 이 문서는 짧게 유지한다.
- 이미 있는 이름이나 기호와 겹치면 두 강의의 파일 **양쪽**에 서로를 적는다.

## 정의와 증명에 관한 약속

- 정의는 "정확히 ~일 때 ○○라 한다"로 양방향이 드러나게 쓴다.
- 증명이 인용할 수 있는 것은 `requires`에 있는 항목의 `:::statement`, 그 진술의 가정, 아래 "받아들인 사실"뿐이다. 다른 항목의 직관, 예시, 참고 블록에만 있는 내용은 인용할 수 없다.
- 변수는 범위를 밝힌다. 변수가 정해지지 않은 문장의 참·거짓을 말하지 않는다.
- 문자 $x$ 로 한 논증이 "모든 $x$"에 대한 증명이 되는 까닭은 `direct-proof`의 진술에 있다.

## 함수와 공역

- 함수는 순서쌍의 집합이다. A에서 B로의 관계(A × B 의 부분집합) 가운데 A의 각 원소에 값이 존재하고 유일한 것. `relation` 항목은 "A 위의 관계"만 정의하고, "A에서 B로의 관계"는 `function`의 진술에서 정의한다.
- **공역**은 "f : A → B"라고 적을 때 선언한 B 이다. 집합 f 만으로는 정해지지 않는다. f의 모든 값이 B′에 속하면 같은 집합 f 는 A에서 B′로의 함수이기도 하다.
- **단사**는 집합 f 만으로 정해진다. **전사, 전단사**는 선언한 공역에 대한 성질이다. "f : A → B 가 전사"처럼 공역을 밝혀 쓴다.
- 두 함수가 같다는 것은 정의역이 같고 모든 원소에서 값이 같다는 것이다. 공역은 같음의 조건이 아니다.
- $g \circ f$ 는 f : A → B, g : B → C 일 때 정의한다. f의 모든 값이 g의 정의역에 속하면 f를 다시 선언해 합성할 수 있다. 이때 "전사의 합성은 전사"는 성립하지 않는다.
- $f^{-1}$ 은 세 가지로 쓰인다: 역관계(언제나 있다), 역함수(역관계가 B에서 A로의 함수일 때), 역상 $f^{-1}(Y)$ (언제나 정의된다). 어느 것인지 밝힌다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 부정, 그리고, 또는 | $\lnot$, $\land$, $\lor$ | 출처(Hammack)는 부정을 ∼ 로 쓴다. 수리논리 입문의 형식 기호 ¬, ∧, ∨, →, ∀, ∃ 는 같은 글자지만 뜻이 없는 기호(정수의 순서쌍)이다 — `conventions/mathematical-logic-intro.md` 의 "명제 논리의 기호와 논리식" 줄 |
| 조건문 | $\Rightarrow$ | |
| 논리적 동치 | $\equiv$ | 출처는 = 로 쓴다. 합동 $a \equiv b \pmod n$ 과 기호가 같으므로 문맥을 밝힌다. 명제에만 쓴다 — 수리논리 입문의 논리식의 "논리적으로 동치"(`equivalent-formulas`)에는 기호를 두지 않는다. 양쪽이 구조이면 모형론 입문의 초등 동치(`theory-and-elementary-equivalence`)이다 |
| 한정 기호 | $\forall x \in X,\ P(x)$ | 여러 변수는 처음 쓸 때 줄임임을 풀어 준다 |
| 여집합, 멱집합, 차집합 | $A^c$, $\mathscr{P}(A)$, $A - B$ | |
| 자연수 | $\mathbb{N} = \{1, 2, 3, \dots\}$ | 0을 포함하지 않는다 |
| 나누어떨어짐 | $a \mid b$ | $b = ac$ 인 정수 $c$ 가 존재 |
| 최대공약수 | $\gcd(a, b)$ | 둘 다 0 은 아닌 정수에 대해서만 정의. 1 이면 서로소 |
| 유한 곱 | $a_1 a_2 \cdots a_n$ | 정수의 곱. 실수의 곱은 `conventions/linear-algebra-2.md` 의 "실수의 유한 곱". `finite-product`에서 재귀적으로 정의. 열은 함수 {1, …, n} → ℤ. 성질 (P1)–(P5). 빈 곱은 정의하지 않는다. 항끼리 곱한 열(`finite-product-of-products`), 재배열(`rearranging-a-finite-product`), 공집합이 아닌 유한한 정수 집합 위의 곱(`product-over-a-finite-set`)이 있다 |
| 처음 n 개의 자연수 | $\{1, \dots, n\}$ | 정수 n ≥ 0 에 대해 {i ∈ ℤ : 1 ≤ i ≤ n}. n = 0 이면 공집합. `finite-set`에서 정의 |
| 원소의 개수 | $\lvert A \rvert = n$ | 유한집합에만. 전단사 {1, …, n} → A 가 존재. n 이 하나로 정해진다는 것과, 유한집합에서는 =, ≤, < 가 전단사·단사의 뜻과 정수의 뜻으로 일치한다는 것은 `number-of-elements-is-unique` |
| 계승 | $n!$ | n 은 자연수. 열 1, 2, …, n 의 곱(`factorial`). 0! 은 정수론 입문에서는 정의하지 않고, 급수와 멱급수 `factorial-from-zero` 가 0 이상인 정수 n 의 계승을 실수로 정해 0! = 1 을 더한다(n ≥ 1 에서는 같은 n!. 음의 정수의 계승은 없다) |
| 오일러 피 함수 | $P_n$, $\varphi(n)$ | P_n = {a ∈ ℤ : 1 ≤ a ≤ n, gcd(a, n) = 1}, φ(n) 은 그 원소의 개수(`euler-phi-function`). φ(p^k) = p^{k−1}(p − 1) 은 정수론 2 `euler-phi-of-prime-power` (3), 곱셈성 φ(mn) = φ(m)φ(n)(gcd(m, n) = 1)은 `euler-phi-is-multiplicative` (3)이다. 해석적 정수론 입문 `sum-of-euler-phi-over-divisors` 는 φ 를 (K7)로 실숫값 산술함수로도 보고 같은 글자로 쓴다((1) 곱셈적, (2) Σ_{d∣n} φ(d) = n 곧 φ ∗ 𝟏 = id, (3) φ = μ ∗ id) |
| 실수의 뺄셈·나눗셈 | $a - b$, $a/b$ | a + (−b), a·b⁻¹ (b ≠ 0). `real-number-arithmetic`. 1/2 는 2⁻¹ |
| 벡터공간의 연산 | $u + v$, $\alpha v$ | "덧셈"과 "스칼라배". 선형대수 강의들의 스칼라는 ℝ 만 쓴다(스칼라가 체 F 의 원소인 **체 위의 벡터공간**은 다항식환과 체 4단원 `vector-space-over-a-field`. `conventions/polynomials-fields-and-galois.md` 의 "체 위의 벡터공간" 줄). 영벡터는 $0_V$ (문맥이 분명하면 0) |
| 함수의 공간, ℝⁿ | $\mathbb{R}^X$, $\mathbb{R}^n$ | ℝ^X 는 X 에서 ℝ 로의 함수 전체. ℝⁿ = ℝ^{{1,…,n}} (n 은 자연수). (x₁, …, xₙ) 은 i 에서의 값이 x_i 인 함수. 이 강의는 ℝ × ℝ 를 ℝ² 로 쓰지 않는다 (`real-function-space`) |
| 벡터의 열 | $v_1, \dots, v_n$ | {1, …, n} 에서 V 로의 함수. 길이 0 인 빈 열을 허용하고 같은 벡터가 되풀이되어도 된다. 벡터의 모임은 집합이 아니라 열로 다룬다. "덧붙인 열", "k 번째 항을 지운 열"은 `finite-sum-of-vectors` |
| 벡터의 유한 합 | $v_1 + \dots + v_n$ | 재귀로 정의. 빈 열의 합은 $0_V$. 실수의 유한 합은 ℝ 을 벡터공간으로 본 경우. 기호 Σ 는 쓰지 않는다(이 합이 덧셈군 (V, +) 의 합과 같다는 것은 다항식환과 체 `finite-sums-in-a-ring` (10)) |
| 생성 | $\operatorname{span}(v_1, \dots, v_n)$ | 일차결합 전체의 집합. 빈 열의 생성은 {0_V} |
| 선형사상 | $Tv$, $T(v)$ | T : V → W 가 (T-합), (T-배)를 만족. 수에서의 값은 T(2) 처럼 괄호를 쳐 번호 (T2)와 구별한다. 열 v 의 상 Tv_1, …, Tv_n 은 합성 T ∘ v |
| 핵과 상 | $\operatorname{Ker} T$, $\operatorname{Ran} T$ | {v : Tv = 0_W}, {Tv : v ∈ V}. Ran T 는 `image-and-preimage`의 T(V). 부분집합 U 의 상 T(U) 와 구별해 쓴다. 핵을 역상 기호 T⁻¹({0}) 로 쓰지 않는다 |
| 선형사상의 공간 | $L(V, W)$ | 값마다의 덧셈과 스칼라배로 벡터공간. 영벡터는 영사상 |
| 행렬 | $M_{m \times n}$, $a_{j,k}$, $\mathbf{a}_k$ | m × n 행렬은 {1,…,m} × {1,…,n} 에서 ℝ 로의 함수(m, n 은 자연수). 성분 a_{j,k} 는 j 가 행, k 가 열. k 번째 열은 굵은 소문자 𝐚_k (ℝᵐ 의 원소). 식으로 나타낸 행렬의 성분은 (A + B)_{j,k}. 직사각형 배열은 이 함수를 적는 표기. ℝᵐ 과 M_{m×1} 을 같은 집합이라 하지 않는다 (`matrix`) |
| 1 × 1 행렬과 ℝ¹ | | 행렬은 언제나 배열(pmatrix)이나 이름으로, ℝ¹ 의 원소는 이름이나 "1 에서의 값이 c 인 원소"로 쓴다. 괄호 하나짜리 (1), (b) 로 쓰지 않는다. 같은 항목의 번호는 "이 항목의 (1)"처럼 쓴다 |
| 전치, 역행렬 | $A^T$, $A^{-1}$ | ℝⁿ 의 원소에는 ᵀ 를 쓰지 않는다. 가역은 m × n 행렬에 대해 왼쪽 역과 오른쪽 역이 모두 있는 것(`invertible-matrix`) |
| 차원 | $\dim V$ | 유한차원(생성하는 열이 있다)인 V 의 기저의 길이. 무한차원 공간에는 정의하지 않고 ∞ 를 쓰지 않는다 (`dimension`) |
| 연립방정식 | $Ax = b$, $(A \mid B)$ | 옆으로 붙인 행렬 (A \| B), 첨가행렬 (A \| b). E(A \| B) = (EA \| EB) (`system-of-linear-equations`) |
| 기본행렬 | $P_{j,k}$, $D_k(c)$, $R_{k,j}(c)$ | 두 행 맞바꾸기, 한 행에 0 이 아닌 수 곱하기, k 번째 행에 j 번째 행의 c 배 더하기. 일반 기본행렬은 G, 기본행렬의 곱(사슬로 정의)은 E, 기약 사다리꼴 행렬은 U. 기본행렬을 늘어놓은 것은 "M_{m×m} 의 벡터의 열"이라 쓴다. 정수론의 P_n 과는 다른 기호다. 가환환 위의 기본행렬은 가군 강의 `elementary-matrix-over-a-ring` 이 가역원 곱하기를 U_k(u) 로 쓰고, 체 위에서 U_k(u) 는 D_k(u) 와 같은 행렬이다((8)) |
| 사다리꼴 | $r$, $\ell_1, \dots, \ell_r$ | "사다리꼴", "기약 사다리꼴"이 본 용어. 피벗의 자리 (j, ℓ_j), 피벗 열의 번호, 자유 열의 번호. 기약 사다리꼴의 유일성은 다루지 않았다 (`echelon-form`) |

| "열"의 두 뜻 | | 행렬의 열(column)과 벡터의 열(sequence). 증명에서 sequence 의 뜻일 때는 끝까지 "벡터의 열"이라고 쓴다 |
| 행렬과 사상 | $Ax$, $T_A$, $[T]$, $I_n$ | Ax 는 열의 일차결합. T_A 는 x 를 Ax 로 보내는 선형사상, [T] 는 k 번째 열이 Te_k 인 행렬. 사상과 행렬을 같은 기호로 쓰지 않는다. 곱 Ax 를 A(1, 1) 처럼 쓰지 않고 벡터에 이름을 붙인다(성분으로 읽힌다) |
| 함수의 제한 | $f\|_X$ | `adding-or-removing-an-element`의 진술에서 정의 |
| 거듭제곱 | $a^k$ | k 는 자연수. 모든 자리가 a 인 길이 k 인 열의 곱(`congruence-arithmetic` 진술). 정수론 입문은 정수의 a⁰ 을 정의하지 않는다. 자연수 지수의 **정수의 지수법칙**은 정수론 입문 3단원 `laws-of-exponents-for-integers` (1)–(6)(합동 꼴 (6) 포함)이다. **정수의 a⁰ = 1** (a = 0 포함)은 군의 작용과 실로우 정리 4단원 `prime-power-divisors` 의 정의이고, 0 이상인 정수 지수의 지수법칙은 그 (1) — (i) a¹ = a, a^{k+1} = a^k·a, (ii) a^{j+k} = a^j·a^k, (iii) (a^j)^k = a^{jk}, (iv) 1^k = 1, 자연수 a 이면 a^k 도 자연수 — 이다. 정수의 음의 지수는 없다. **"지수법칙"은 여러 뜻으로 쓰인다**: 제목이 "지수법칙"인 항목 `laws-of-exponents` 는 군의 거듭제곱(모든 정수 지수)의 것이고, 정수의 것은 `laws-of-exponents-for-integers`(자연수 지수)와 `prime-power-divisors` (1)(0 이상인 지수), 실수의 것은 `power-of-a-real-number`, 복소수의 것은 `power-of-a-complex-number` (3)이다. 인용할 때는 낱말만 쓰지 말고 항목과 번호로 가리킨다. **실수의 거듭제곱** aⁿ (n 은 0 이상의 정수, a⁰ = 1, 0⁰ = 1 포함)은 해석학 입문 `power-of-a-real-number`에서 재귀 정리로 따로 정의하고 지수법칙·순서 성질 (1)–(7)을 증명했다. 이 항목에 음의 지수는 없다(a⁻¹ 은 역수 기호). **양수 밑**의 실수 지수 a^y = exp(y ln a) 는 리만 적분 7단원 `real-power`에 있고, 양수 밑에서 aⁿ, 역수 a⁻¹, √a 와 같은 값임이 그 항목 (1)–(3)에 증명되어 있다. 밑이 0 이하이면 0 이상인 정수 지수와 역수 기호뿐이다. 정수 a 와 0 이상인 정수 k 에서 정수의 거듭제곱(`prime-power-divisors`)과 a 를 (K7)로 실수로 본 실수의 거듭제곱(`power-of-a-real-number`)이 같은 수라는 것은 해석적 정수론 입문 1단원 `squarefree-number` (4)에 있다. **환의 거듭제곱**(단위원을 갖는 가환환의 a^k, a⁰ = 1)은 다항식환과 체 `finite-products-in-a-commutative-ring` 에 있고, 환 ℤ 에서는 정수의 거듭제곱과 같으며((10)(i)), 환 ℝ, ℂ 에서는 실수·복소수의 거듭제곱과 같다(`polynomials-and-polynomial-functions` (5)). **복소수의 거듭제곱** zⁿ 은 복소수 `power-of-a-complex-number` 에서 재귀 정리로 정한다(z⁰ = 1, 0⁰ = 1. z ≠ 0 이면 음의 정수 지수는 곱셈군 ℂ^× 에서의 거듭제곱이고 지수법칙은 그 (3)). 실수 x 에서 ι(x)ⁿ = ι(xⁿ) 이다((5)). **선형사상과 행렬의 거듭제곱** T^k, A^k 는 선형대수 4 `power-of-linear-map`(아래 줄) |

| 기호 f′ 의 여러 뜻 | $f'$, $g'(c)$ | 정의역과 대상으로 구별한다: (i) 구간 위의 실함수의 미분계수와 도함수(해석학 입문 `derivative`), (ii) 다항식의 형식적 도함수(다항식환과 체 `formal-derivative`), (iii) 정의역이 ℂ 의 열린집합인 복소함수의 복소 미분(`complex-derivative`. 실함수를 ι 로 옮긴 것과의 일치는 그 (6)), (iv) 구간 I 위의 **실변수 복소수값 함수** g : I → ℂ 의 미분계수 g′(c) = (Re g)′(c) + (Im g)′(c) i (`derivative-of-complex-valued-function`. 끝점에서도 정하고, ι ∘ u 와의 일치는 그 (3)). (iv)의 **연속미분가능**은 Re g 와 Im g 가 연속미분가능한 것이다. (iii)과 (iv)를 잇는 것은 `primitive-and-path-integral` (1)의 **경로를 따른 연쇄법칙**, (v) 구간 I 위의 **곡선** γ : I → ℝⁿ 의 미분계수 γ′(t) ∈ ℝⁿ(다변수 해석학 `curves-and-mean-value-inequality`. 성분마다의 미분계수이고 끝점에서도 정한다. 열린집합인 구간에서 전미분과 맞는다는 것은 `derivative-in-one-variable-and-total-derivative` (2)). 정의역이 ℝⁿ 의 열린집합인 사상에는 f′ 을 쓰지 않고 전미분 Df(p) 를 쓴다 |

| 함수 | $f : A \to B$ | 아래 "함수와 공역" 참조 |
| 합성, 항등함수 | $g \circ f$, $i_A$ | |
| 동치류 | $[a]$ | |
| 크기가 같다 | $\lvert A \rvert = \lvert B \rvert$ | A에서 B로의 전단사가 존재한다는 뜻의 표기 전체. 무한집합에서 $\lvert A \rvert$ 는 수가 아니다 |

쓰지 않는 기호: $\iff$, $\mapsto$, $\subsetneq$. 문장으로 풀어 쓴다. 쓰면 검사에서 경고가 나온다. **유한 합의 기호 $\sum$ 는 두 항목이 정의한다**: 실수의 유한 합은 리만 적분 1단원 `finite-sum-of-reals`, 덧셈 표기로 쓰는 아벨군(환, 체 위의 벡터공간 포함)의 유한 합은 다항식환과 체 1단원 `finite-sums-in-a-ring`. 둘 가운데 하나가 선행(requires 의 닫힘)에 있는 항목에서만 쓴다(없으면 검사가 경고한다). 선형대수 강의들의 벡터의 합과 줄임표 합에는 쓰지 않는다. ℝ, ℂ 에서 두 쪽의 Σ 가 같은 값이라는 것은 `polynomials-and-polynomial-functions` (5). **급수의 합 Σ_{n=1}^∞ x_n** 과 첫 번호가 m 인 Σ_{n=m}^∞ t_n, 꼬리의 합은 급수와 멱급수 `sum-of-a-series` 가 정의하고(수렴할 때의 합인 수에만), 0 부터의 합 Σ_{n=0}^k, Σ_{n=0}^∞ 은 `series-indexed-from-zero` 가 정의한다(위 표). 함수항 급수와 멱급수 자체에는 Σ 기호를 쓰지 않는다. 선형대수 3 `singular-value-decomposition` 은 대문자 Σ (\Sigma)를 합의 기호가 아니라 행렬의 이름으로 쓰고 진술에서 그렇게 밝힌다(검사가 막는 것은 \sum 이다). **집합 위의 합 Σ_{x∈A}** 는 세 항목이 정의한다: 유한집합 위의 실수의 합은 조합론과 그래프 이론 `sum-over-a-finite-set`, [0, ∞] 값의 아무 집합(가산이 아니어도 된다) 위의 합은 이산 확률 `sum-of-nonnegative-terms-over-a-set`, 절대합가능한 실숫값 함수의 합은 이산 확률 `absolutely-summable-function`. 셋은 함께 정의되는 곳에서 같은 수다(뒤 두 항목의 (2)(i)와 (1)). 절대합가능하지 않은 실숫값 함수에는 이 기호를 쓰지 않는다. ℝ 과 ℂ 값을 함께 다루는 꼴은 힐베르트 공간과 함수해석 입문 `absolutely-summable-scalar-function`, 노름공간의 급수 Σ_{n=m}^∞ 는 `normed-space`, 벡터의 순서 없는 합(없을 수도 있다)은 `orthonormal-family` 가 정한다. **양쪽 유한 합 Σ_{n=−N}^{N}** (0 이상인 정수 N) 은 푸리에 급수 `symmetric-finite-sum` 이 z₀ + Σ_{k=1}^{N}(z_k + z_{−k}) 로 정의한다(위 표). 다항식환과 체 `finite-sums-in-a-ring` 의 Σ_{k=m}^{n} 도 m 이 음수일 때 ℂ 에서 뜻이 있지만, 둘이 같은 수라는 진술은 아직 없다(`polynomials-and-polynomial-functions` (5)의 일치는 1 ≤ m 인 합과 0 부터의 합까지). 푸리에 급수 강의는 아래 끝이 음수인 합을 앞의 뜻으로만 쓴다. 형식적 멱급수의 합산 가능한 족의 합 Σ_{i∈I} f_i 와 형식적 무한곱 ∏_{i∈I} a_i 는 정수 분할과 q-급수의 `summable-family-of-power-series`, `formal-infinite-product` 가 정하고, 수렴하는 급수의 합 Σ_{n=1}^∞, 절대수렴하는 무한곱 ∏_{n=1}^∞(`infinite-product`)과 다른 정의이다.

머리말의 `title`, `summary`, `aliases`는 수식으로 렌더링되지 않는다. 말이나 유니코드 기호(ℕ, ℤ, ≤, ⊆, ∅)로 쓴다.

## 용어

- **명제**는 statement 의 번역이다. 항목 종류 표시의 "명제"(proposition, 가벼운 정리)와 다르다.
- 전칭 기호, 존재 기호, 열린 문장, 나누어떨어짐, 대우 증명, 귀류법, 가산 무한 집합.
- **유한집합, 무한집합**은 `finite-set`의 정의를 쓴다. ℕ, ℕ 을 포함하는 집합, 가산 무한 집합이 무한집합이라는 것은 `natural-numbers-are-infinite`에 있다.

- **비가산**의 정의는 수학의 언어 `countably-infinite-set` 에 있다(무한집합이면서 ℕ 에서 오는 전단사가 없는 것). ℝ 이 비가산이라는 것은 집합론 기초 1단원 `reals-and-power-set-of-naturals` (4)가, 비가산 집합 위로의 전사가 있으면 정의역도 비가산이라는 것은 `injections-and-surjections-compared` (6)이 진술한다. 𝒫(ℕ) 이 비가산이라는 것을 따로 진술한 항목은 없다(`power-set-of-n-is-not-countably-infinite` 는 전단사가 없다는 것만 진술한다. `reals-and-power-set-of-naturals` (3)(4)와 크기가 같은 집합으로 옮기면 나온다). 필요하면 그 항목 안에서 보이거나 지휘자에게 보고한다.

## 받아들인 사실 (증명 없이 쓰는 것)

새 항목에서 아래 사실을 쓸 때는 해당 항목을 `requires`에 넣고 "○○의 진술에서 받아들인 …"으로 인용한다. 목록에 없는 사실을 증명 없이 쓰려면 증명 첫머리에 목록을 만들어 이름을 붙이고, 보고에 적는다. 여러 항목이 쓰게 될 사실이면 지휘자가 어느 항목의 진술에 둘지 정한다.

| 사실 | 적힌 곳 |
|---|---|
| 정수끼리 더하거나 빼거나 곱한 결과는 정수이다 | `even-and-odd` 진술 |
| 모든 정수는 짝수이거나 홀수이며 둘 다인 정수는 없다 | `even-and-odd` 진술 |
| (Z1) 정수 a < b 이면 a + 1 ≤ b. 특히 양의 정수는 1 이상 | `prime-number` 진술 |
| (Z2) 양수와 0 이하인 수의 곱은 0 이하 | `prime-number` 진술 |
| (Z3) 양수를 곱해도 부등호 방향이 유지된다 | `prime-number` 진술 |
| (Z4) n ≠ 0 이고 n = dn 이면 d = 1 | `prime-number` 진술 |
| (Z5) 삼분법: 정수 a, b 에 대해 a < b, a = b, a > b 가운데 정확히 하나 | `well-ordering-principle` 진술 |
| (Z6) 순서의 추이성 (<, ≤, 섞인 꼴) | `well-ordering-principle` 진술 |
| (Z7) 양변에 같은 정수를 더하거나 빼도 등식과 부등식이 유지된다 | `well-ordering-principle` 진술 |
| (Z8) 0 < 1 | `well-ordering-principle` 진술 |
| 정수의 계산 법칙(교환·결합·분배, 0 과 1 과 음수의 계산)과 구체적인 정수 사이의 등식·부등식 | `well-ordering-principle` 진술 (쓸 때마다 적지 않아도 된다) |
| 유한 곱의 재귀적 정의가 모든 길이 n 과 모든 열에 값을 하나 정한다 (재귀 정의 일반의 정당성은 다루지 않는다. 다른 재귀 정의가 필요하면 그 항목의 진술에서 따로 받아들인다) | `finite-product` 진술 |
| (K1)–(K7) 실수의 계산 법칙: 교환, 결합, 분배, 0 과 1 (0 ≠ 1), 덧셈 역원과 0 이 아닌 수의 역수의 존재, 정수는 실수이고 정수 0, 1, −n 과 정수끼리의 계산이 실수로서의 것과 같다. 순서와 절댓값은 없다 | `real-number-arithmetic` 진술 |
| 벡터의 유한 합의 재귀 정의가 모든 길이와 모든 열에 값을 하나 정한다 | `finite-sum-of-vectors` 진술 |
| "항을 m 개 지워 얻는 열"의 재귀 정의가 모든 m 과 모든 열에 뜻을 정한다 | `spanning-list-contains-basis` 진술 |
| (Y1) 실수 a, b 에 대하여 aa + bb = 0 이면 a = 0 이고 b = 0 (실수의 순서에서 나오는 사실. 이 강의는 순서를 다루지 않으므로 받아들인다) | `eigenvalue-examples` 진술 |
| (W1)–(W4) 실수의 순서: 삼분법, 추이성, 덧셈과 순서, 양수의 곱은 양수 | `real-order-axioms` 진술 |
| (U) 최소상계 성질: ℝ 의 공집합이 아니고 위로 유계인 부분집합은 ℝ 안에 상한을 갖는다 | `least-upper-bound-property` 진술 |
| 수학적 귀납법의 원리 (시작점이 정수 m 인 꼴 포함) | `mathematical-induction` 진술 |
| 유리수는 분자와 분모가 둘 다 짝수는 아닌 분수로 쓸 수 있다 | `rational-and-irrational-numbers` 진술 (이제 다항식환과 체 `rational-numbers-field` (2)(ii)에서 나온다 — 아래 "앞에서 받아들였다가 … 증명된 것") |
| 제곱하여 2가 되는 양의 실수가 꼭 하나 있다 | `sqrt2-is-irrational` 진술 |
| 소수 전개에 관한 (D1), (D2), 자연수는 실수이다 | `reals-are-not-countably-infinite` 진술 |

표준 인용 문구: "정수의 합·곱은 정수라는 기본 성질([[even-and-odd]]에서 증명 없이 받아들임)에 의해".

증명 첫머리에 그 항목만의 목록을 둔 곳: `bernoulli-inequality` (R1)–(R6) 실수의 연산과 부등식, `n-and-z-have-equal-cardinality` (O1)–(O4), (A1).

받아들인 사실에서 **증명된** 것으로, 진술을 그대로 인용할 수 있는 것: `well-ordering-principle`의 (L1) a < b 와 b ≤ a 는 함께 성립하지 않는다, (L2) a ≤ b 이고 b ≤ a 이면 a = b, (L3) a − 1 < a < a + 1; 정렬 원리와 그 두 따름(아래로 유계인 정수 집합의 최소 원소, 위로 유계인 정수 집합의 최대 원소); `division-theorem`(나눗셈 정리, 나누는 수가 양수인 판); 정수론 입문 2단원의 유클리드 보조정리와 소인수분해의 유일성(정렬한 꼴), 3단원의 합동식의 계산·소거·역원; `coprime-to-modulus`의 (5) (0 ≤ c, d ≤ n − 1 이고 c ≡ d (mod n) 이면 c = d). `even-and-odd`가 받아들인 짝·홀의 이분은 이제 나눗셈 정리의 한 경우로 증명되지만, 그 항목을 인용하는 기존 항목들은 그대로 둔다.

자주 쓰는 꼴: 정수 c, k 에 대하여 c ≤ k 이거나 c ≥ k + 1 이다. (Z5)와 (Z1)에서 나오므로 "(Z5)와 (Z1)에 의해"로 인용한다.

번호의 글자는 강의를 넘어 겹치지 않게 한다. 이미 쓴 글자: Z, L, F, P, D, O, A, R, K, V, B, G, E, S, H, C, N, I, Q, T, X, J, Y, W, U. 남은 글자는 M 뿐이고 쓰지 않는다(출처들이 다른 뜻으로 쓴다). (7~8단원의 항목은 새 글자를 쓰지 않고 "[[항목]]의 (n)"으로 인용한다.) 새 번호를 붙일 때는 이 문서와 `grep -rn "(X1)" content/` 로 확인한다. 선형대수 2 도 새 글자를 쓰지 않았다(행렬식 함수의 조건은 (i)–(iii)과 `determinant-function` (4)의 (ii′), 나머지는 "[[항목]]의 (n)"). 선형대수 3 도 새 글자를 쓰지 않았다(내적의 조건 (i)–(iii), 쌍선형 형식의 조건 (i)(ii), 나머지는 "[[항목]]의 (n)"). 급수와 멱급수도 새 글자를 쓰지 않았다(기존의 (K…), (Z…)를 인용하고, 나머지는 "[[항목]]의 (n)"). 군의 작용과 실로우 정리도 새 글자를 쓰지 않았다(작용의 조건 (i)(ii), 나머지는 "[[항목]]의 (n)". 기존의 (Z…), (L…), (F…), (K…), (P…)를 인용한다). 다항식환과 체도 새 글자를 쓰지 않았다(스칼라배의 조건 (i)–(iv), 부분공간의 조건 (i)–(iii), 부분정규열의 조건 (i)(ii), 나머지는 "[[항목]]의 (n)". 기존의 (Z…), (L…), (K…), (V…) 등을 인용한다). 복소해석도 새 글자를 쓰지 않았다(기존의 (Z…), (K…), (W…)를 인용하고, 나머지는 "[[항목]]의 (n)". `liouville-theorem` 증명의 "보조 사실 (A)"는 그 증명 안의 이름이다). 르베그 적분과 측도론은 σ-대수의 조건 (σ1)–(σ3), (σ2′)와 측도의 조건 (M1)(M2)를 썼다 — 남은 글자 M 을 이 강의가 썼으므로 새 글자는 더 없다(위상수학 입문 `metric-space` 의 출처 메모에 나오는 (M1)–(M3)은 출처의 번호이고 이 사이트의 번호가 아니다). 선형대수 4 도 새 글자를 쓰지 않았다(기존의 (Z…), (L…), (P1) 등을 인용하고, 나머지는 "[[항목]]의 (n)"). 위상수학 2 도 새 글자를 쓰지 않았다(위상의 조건 (i)–(iii) 같은 기존 이름과 "[[항목]]의 (n)"만 쓴다). 정수론 2 도 새 글자를 쓰지 않았다(기존의 (Z…), (L…), (F…), (P…)를 인용하고, `binomial-lifting-modulo-prime-powers` 의 (가정 A)는 그 항목 안의 이름, 나머지는 "[[항목]]의 (n)"). 군론 2 도 새 글자를 쓰지 않았다(기존의 (Z…), (L…)를 인용하고, 내부 직곱의 조건 (i)–(iii)과 불변 인자의 열의 조건 (i)–(iii)은 그 항목 안의 이름, 나머지는 "[[항목]]의 (n)"). 해석적 정수론 입문도 새 글자를 쓰지 않았다(기존의 (Z…), (L…), (K…), (F…), (G), (U)를 인용하고, 나머지는 "[[항목]]의 (n)"). 측도론적 확률론은 그 강의의 항목 안에서만 쓰는 이름 (M1)–(M3)(마팅게일의 조건), (λ1)–(λ3), (CE1)(CE2), (OM1)–(OM4), 가정 (L) 을 두었다 — 측도의 조건 (M1)(M2), 앞의 (L…)과 글자가 겹치므로 항목을 밝혀 "[[항목]]의 (M1)"로 인용한다. 그 밖의 번호는 "[[항목]]의 (n)"이고 (가정 1)(가정 2), (조건 A)(조건 B)는 그 항목 안의 이름이다.

앞에서 받아들였다가 해석학 입문 1단원에서 증명된 것(기존 항목의 문구는 그대로 둔다): (Y1) → `order-properties-of-reals`의 (5); `bernoulli-inequality`의 순서 사실 (R3)–(R6) → 같은 항목; `prime-number`의 (Z2), (Z3)의 실수판 → 같은 항목의 (4); "제곱하여 2 가 되는 양의 실수가 꼭 하나 있다" → `square-root-exists`의 (1). 해석학 입문의 항목은 이 받아들인 사실들을 인용하지 않고 증명된 쪽을 인용한다.

앞에서 받아들였다가 다항식환과 체 3단원에서 증명된 것(기존 항목의 문구는 그대로 둔다): `rational-and-irrational-numbers` 의 "유리수는 분자와 분모가 둘 다 짝수는 아닌 분수로 쓸 수 있다" → `rational-numbers-field` 의 (2)(ii)(모든 유리수는 b ≥ 1, gcd(a, b) = 1 인 a/b 로 쓰이고, gcd(a, b) = 1 이면 a 와 b 가 둘 다 짝수일 수 없다. 이 마지막 단계는 그 항목에 적혀 있지 않으므로 인용하는 쪽이 `greatest-common-divisor` 로 보인다). 새 항목은 받아들인 쪽이 아니라 `rational-numbers-field` 를 인용한다.

강한 귀납법은 받아들인 원리가 아니다. `strong-induction`이 보통의 귀납법에서 끌어낸다.
