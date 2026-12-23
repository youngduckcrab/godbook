---
title: 단일연결 영역의 특징짓기
title_en: Characterizations of Simply Connected Regions
aliases: [단일연결 영역의 동치 조건, 단일연결의 판정, 평면 영역의 단일연결, equivalent conditions for simple connectivity, characterizations of simply connected domains]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "공집합이 아닌 영역이 단일연결이라는 것은, 모든 정칙함수에 원시함수가 있다는 것, 0 이 되지 않는 정칙함수에 정칙 로그나 정칙 제곱근이 있다는 것, 모든 조화함수에 조화켤레가 있다는 것, 단위 원판과 위상동형이라는 것과 모두 같은 말이다. 공집합과 연결이 아닌 열린집합은 따로 본다."
requires: [riemann-mapping-theorem, bounded-injective-function-from-square-roots, cauchy-theorem-for-simply-connected-regions, holomorphic-logarithm-and-roots, harmonic-conjugate, harmonic-functions-and-holomorphic-functions, injective-entire-functions, biholomorphic-function, simply-connected-space, contractible-space, homotopy-equivalence, path-connected-space, connected-space, homeomorphism, zero-derivative-on-a-region, primitive-and-path-integral, path-in-the-complex-plane, path-integral, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, complex-exponential-is-onto, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-derivative, continuity-of-complex-operations, complex-plane-as-metric-space, open-set-in-metric-space, subspace-topology, complex-conjugate, complex-number, complex-field, modulus-of-complex-number, exponential-function, bernoulli-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, Definition 4.3.1, Exercise 4.3.2 (p.99), Corollary 4.3.5 (p.101), Proposition 4.3.6 (p.101–102), Proposition 4.3.7 (p.102); 5.4절 Counting zeros and poles, 5.4.1 소절 The argument principle, Exercise 5.4.7 (p.139); 6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Remark 6.3.4 (p.158); 6.3.2 소절 Simply connected is simply connected, Corollary 6.3.5 (p.159–160), Remark 6.3.6 (p.160); 6.3.3 소절 Cycles around compacts and simply-connectedness, Theorem 6.3.8 (p.163), Exercise 6.3.16 b) (p.164); 6.3.1 소절, Exercise 6.3.3 (p.159)"
    checked: original
    note: "출처의 Definition 4.3.1 은 모든 순환의 감는 수로 단일연결을 정하고, 호모토피의 뜻과 같다는 것을 Corollary 6.3.5 에서 리만 사상 정리로 보인다. 이 항목의 단일연결은 처음부터 호모토피의 뜻이다. Proposition 4.3.6 의 (i), (ii), (iii), (v) 가 이 항목의 (가), (나), (라), (다)에 해당한다. 그 명제의 (iv), (vi) 은 U 에 들지 않는 점마다 1/(z − p) 를 보는 조건이고 이 항목은 싣지 않는다. 제곱근에 대해서는 'The existence of roots, in particular the square root, can also be put on the list, but the proof is a little trickier' 라 하고 리만 사상 정리의 증명으로 미룬다. (바)에서 (아)로 가는 길이 그것이다. (사)는 Exercise 6.3.16 b) 이다. 힌트는 Exercise 5.4.7 을 보라는 것이고, 그 문제는 z − p 의 정칙 제곱근이 있으면 p 를 한 번 도는 닫힌 경로가 없음을 보이라는 것이다. 이 항목은 n 의 거듭제곱마다 근을 얻어 적분이 0 임을 보인다. Exercise 4.3.2 는 𝔻 와 쌍정칙인 집합이 단일연결임을 보이라는 것이다. 예시 '평면에서 다른 단일연결 영역으로 가는 정칙함수'는 Exercise 6.3.3 이다. 출처는 연결이 아닌 집합에는 단일연결이라는 말을 정하지 않는다고 각주(p.99)에 적는다. ℂ∞ − U 가 연결이라는 조건과의 동치(Proposition 4.3.7, Theorem 6.3.8)는 이 항목이 싣지 않는다."
  - ref: isabelle-hol-complex-analysis
    loc: "simply_connected_eq_winding_number_zero 부터 simply_connected_eq_homeomorphic_to_disc 까지, Riemann_Mapping.thy:728–764; contractible_eq_simply_connected_2d, Riemann_Mapping.thy:790–800; simply_connected_eq_continuous_log, simply_connected_eq_continuous_sqrt, Riemann_Mapping.thy:1300–1319"
    checked: original
    note: "열린집합 S 에 대해 단일연결과 같은 조건 일곱을 진술한다. 그 가운데 경로 적분이 0, 원시함수, 로그, 제곱근의 조건에는 S 가 연결이라는 것이 함께 적혀 있고, 원판과 쌍정칙이거나 위상동형이라는 조건에는 S 가 공집합인 경우가 따로 적혀 있다. 이 항목의 (2)가 그 까닭을 설명한다. contractible_eq_simply_connected_2d 는 (차)와 (가)가 같다는 것을 열린집합에 대해 진술한다. simply_connected_eq_continuous_log 와 simply_connected_eq_continuous_sqrt 는 (라)와 (바)의 정칙함수를 연속함수로 바꾼 조건도 단일연결과 같다는 것이고, 이 항목은 싣지 않는다."
  - ref: greene-kim-riemann-mapping
    loc: "1절 The Theorem's exact statement and the first steps in the proof, Theorem 1.1 (p.3)"
    checked: original
    note: "모든 정칙함수가 원시함수를 갖는다는 조건 (나)만으로 U ≠ ℂ 가 단위 원판과 쌍정칙이라고 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결은 [[simply-connected-space|단일연결 공간]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 복소 원시함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]], 닫힌 경로열과 그 상은 [[path-in-the-complex-plane|경로]], 적분 $\int_\Gamma f$는 [[path-integral|경로 적분]], 정칙 로그와 정칙 $n$제곱근은 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 것이다. $\mathbb{C}$의 열린집합 위의 조화함수는 [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]], 조화켤레는 [[harmonic-conjugate|조화켤레]]의 것이다. 쌍정칙과 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]], 위상동형은 [[homeomorphism|위상동형사상]], 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $\mathbb{C}$에서의 것이고, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 위상을, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]]의 것이다.

1. (**같은 말들**) $U$가 $\mathbb{C}$의 **공집합이 아닌 영역**이라 하자. 다음은 모두 같은 말이다.
   - (가) $U$는 단일연결이다.
   - (나) $U$ 위의 모든 정칙함수는 $U$ 위의 복소 원시함수를 갖는다.
   - (다) $U$ 위의 모든 정칙함수 $f$와 상이 $U$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서 $\int_\Gamma f = 0$이다.
   - (라) $U$ 위의 값이 $0$이 되지 않는 모든 정칙함수는 정칙 로그를 갖는다.
   - (마) 모든 자연수 $n$에 대하여, $U$ 위의 값이 $0$이 되지 않는 모든 정칙함수는 정칙 $n$제곱근을 갖는다.
   - (바) $U$ 위의 값이 $0$이 되지 않는 모든 정칙함수는 정칙 제곱근을 갖는다.
   - (사) $n \ge 2$인 어떤 자연수 $n$이 있어, $U$ 위의 값이 $0$이 되지 않는 모든 정칙함수는 정칙 $n$제곱근을 갖는다.
   - (아) $U = \mathbb{C}$이거나 $U$는 $\mathbb{D}$와 쌍정칙이다.
   - (자) $U$는 $\mathbb{D}$와 위상동형이다.
   - (차) $U$는 축약가능하다.
   - (카) $U$ 위의 모든 조화함수는 조화켤레를 갖는다.
2. (**빠진 경우**) (1)에서 "공집합이 아닌"과 "영역"은 뺄 수 없다.
   - (i) $U = \emptyset$이면 (가)–(사)와 (카)는 성립하고 (아), (자), (차)는 성립하지 않는다.
   - (ii) $U$가 영역이 아닌 열린집합이면 (가), (아), (자), (차)는 모두 성립하지 않는다.
   - (iii) $U_1$, $U_2$가 공집합이 아닌 단일연결 영역이고 $U_1 \cap U_2 = \emptyset$이라 하자. $U = U_1 \cup U_2$는 영역이 아닌 열린집합이고 (나)–(사)와 (카)를 만족한다.
3. (**두 종류**) $U$와 $V$가 공집합이 아닌 단일연결 영역이라 하자.
   - (i) $U = \mathbb{C}$이거나 $U$는 $\mathbb{D}$와 쌍정칙이고, 두 경우가 함께 일어나지는 않는다.
   - (ii) $U$와 $V$가 쌍정칙인 것은 정확히 $U$와 $V$가 둘 다 $\mathbb{C}$이거나 둘 다 $\mathbb{C}$가 아닐 때이다.
   - (iii) $U$와 $V$는 언제나 위상동형이다.
:::

:::english
1. (**Equivalent conditions**) Let $U$ be a **nonempty region** in $\mathbb{C}$. The following are equivalent.
   - (가) $U$ is simply connected.
   - (나) Every holomorphic function on $U$ has a complex primitive on $U$.
   - (다) $\int_\Gamma f = 0$ for every holomorphic function $f$ on $U$ and every closed chain of paths $\Gamma$ whose image is a subset of $U$.
   - (라) Every nowhere zero holomorphic function on $U$ has a holomorphic logarithm.
   - (마) For every natural number $n$, every nowhere zero holomorphic function on $U$ has a holomorphic $n$th root.
   - (바) Every nowhere zero holomorphic function on $U$ has a holomorphic square root.
   - (사) There is a natural number $n \ge 2$ such that every nowhere zero holomorphic function on $U$ has a holomorphic $n$th root.
   - (아) $U = \mathbb{C}$ or $U$ is biholomorphic to $\mathbb{D}$.
   - (자) $U$ is homeomorphic to $\mathbb{D}$.
   - (차) $U$ is contractible.
   - (카) Every harmonic function on $U$ has a harmonic conjugate.
2. (**The excluded cases**) Neither "nonempty" nor "region" can be dropped in (1).
   - (i) If $U = \emptyset$, then (가)–(사) and (카) hold, while (아), (자), (차) fail.
   - (ii) If $U$ is an open set that is not a region, then (가), (아), (자), (차) all fail.
   - (iii) Let $U_1$, $U_2$ be nonempty simply connected regions with $U_1 \cap U_2 = \emptyset$. Then $U = U_1 \cup U_2$ is an open set that is not a region, and it satisfies (나)–(사) and (카).
3. (**Two kinds**) Let $U$ and $V$ be nonempty simply connected regions.
   - (i) Either $U = \mathbb{C}$ or $U$ is biholomorphic to $\mathbb{D}$, but not both.
   - (ii) $U$ and $V$ are biholomorphic if and only if both are $\mathbb{C}$ or neither is $\mathbb{C}$.
   - (iii) $U$ and $V$ are always homeomorphic.
:::

## 직관

열한 개의 조건은 서로 다른 세계의 말입니다. (가), (자), (차)는 모양만 보는 위상의 말이고 정칙함수가 나오지 않습니다. (나)–(사)는 그 위의 정칙함수로 무엇을 할 수 있는지를 말하는 해석의 말입니다. (아)는 정칙함수로 옮겼을 때 무엇과 같은지를, (카)는 조화함수를 말합니다. 이것이 모두 같은 말이라는 것이 이 정리입니다.

위상에서 해석으로 가는 쪽은 앞에서 한 일입니다. 구멍이 없으면 경로 적분이 끝점만으로 정해지고, 그러면 원시함수가 생기고, 원시함수가 로그를, 로그가 제곱근을 줍니다. 한 걸음 갈 때마다 조건은 약해지는 것처럼 보입니다. 제곱근 하나만 뽑을 수 있다는 것은 모든 정칙함수를 적분할 수 있다는 것보다 훨씬 작은 요구 같습니다.

돌아오는 길이 리만 사상 정리입니다. 그 증명은 제곱근밖에 쓰지 않았으므로 가장 약해 보이는 (바)에서 곧바로 (아)가 나옵니다. $\mathbb{C}$와 원판은 한 점으로 줄일 수 있으니 (차)이고, 그러면 구멍이 없습니다. 이렇게 한 바퀴를 돌면 모두가 같은 말이 됩니다.

조화함수는 로그를 거쳐 들어옵니다. 값이 $0$이 되지 않는 정칙함수 $f$의 로그가 있다면 그 실수부는 $\ln|f|$일 수밖에 없습니다. $\ln|f|$는 언제나 조화함수이므로, 허수부가 될 조화켤레만 있으면 로그가 생깁니다.

(2)는 조건을 읽을 때의 주의입니다. 원시함수나 제곱근은 조각마다 따로 만들어 붙일 수 있으므로, 떨어진 두 조각으로 된 집합도 (나)–(사)를 만족합니다. 이 조건들은 연결인지를 알아보지 못합니다.

## 증명

:::idea
(가)에서 (나), (라), (마), (바)로 내려가고, 리만 사상 정리로 (아)에, 축약가능성으로 (차)를 거쳐 (가)로 돌아온다. (다)는 (나)와, (자)는 (아)와 (가) 사이에, (카)는 (가)와 (라) 사이에 끼운다. (사)에서는 정수 $\frac{1}{2\pi i}\int f'/f$가 $n$의 모든 거듭제곱으로 나누어떨어진다는 것으로 (라)를 얻는다.
:::

:::hint
(카)에서 (라)로: $u = \ln|f|$의 조화켤레 $v$로 $F = u + vi$를 만들고 $f \cdot \exp(-F)$의 절댓값을 보라.
:::

:::hint
(사)에서 (라)로: $g$가 값이 $0$이 되지 않는 정칙함수이면 닫힌 경로열에서 $g'/g$의 적분은 $2\pi i$의 정수배이다. $g^N = f$이면 $f'/f = Ng'/g$이다.
:::

:::proof
**정수성.** 먼저 다음을 보인다. 아래에서 이 사실을 "정수성"이라 부른다. $U$가 열린집합이고 $g : U \to \mathbb{C}$가 값이 $0$이 되지 않는 정칙함수이며 $\Gamma$가 상이 $U$의 부분집합인 닫힌 경로열이면, 어떤 정수 $N$에 대하여
$$
\int_\Gamma \frac{g'(z)}{g(z)}\,dz = 2\pi i N
$$
이다.

$\gamma : [a, b] \to \mathbb{C}$가 상이 $U$의 부분집합인 C¹ 경로라 하자. 정칙 로그와 정칙 n제곱근의 (1)에 의해 $g'/g$는 정칙함수이므로 연속이고, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)에 의해
$$
E(t) = \int_a^t \frac{g'(\gamma(s))\,\gamma'(s)}{g(\gamma(s))}\,ds
$$
인 함수 $E : [a, b] \to \mathbb{C}$는 연속미분가능하고 $E'(t) = g'(\gamma(t))\gamma'(t)/g(\gamma(t))$이다. $e(t) = g(\gamma(t))\exp(-E(t))$로 두면 경로를 따른 연쇄법칙(복소 원시함수와 경로 적분의 (1)), $\exp' = \exp$([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1))와 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5)에 의해 $[a, b]$의 모든 $t$에서
$$
\begin{aligned}
e'(t) &= g'(\gamma(t))\,\gamma'(t)\exp(-E(t)) \\
&\quad - g(\gamma(t))\,E'(t)\exp(-E(t)) \\
&= 0
\end{aligned}
$$
이다. 그 항목의 (7)에 의해 $e$는 상수함수이고, $E(a) = 0$이므로 $e(b) = e(a) = g(\gamma(a))$이다. $E(b) = \int_\gamma g'/g$이므로
$$
g(\gamma(b)) = g(\gamma(a))\exp\Bigl(\int_\gamma \frac{g'}{g}\Bigr)
$$
이다. $\Gamma = (\gamma_1, \dots, \gamma_k)$의 시작점을 $z_0$이라 하자. $\gamma_j$의 끝점이 $\gamma_{j+1}$의 시작점이므로, 이 식을 $\gamma_1$부터 차례로 쓰면 $k$에 대한 귀납으로 $\Gamma$의 끝점에서의 $g$의 값은 $g(z_0)\exp\bigl(\int_\Gamma g'/g\bigr)$이다. $\Gamma$가 닫혀 있고 $g(z_0) \ne 0$이므로 $\exp\bigl(\int_\Gamma g'/g\bigr) = 1$이고, [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해($1 = \exp(0)$이다) 정수성이 성립한다.

**(1)의 증명.** $U$가 공집합이 아닌 영역이라 하자.

*(가)이면 (나).* 단일연결 영역의 코시 정리의 (1)이다.

*(나)와 (다).* $U$가 영역이므로, 정칙함수마다 단일연결 영역의 코시 정리의 (4)를 쓰면 (나)와 (다)는 같은 말이다.

*(나)이면 (라).* $f$가 $U$ 위의 값이 $0$이 되지 않는 정칙함수이면 $f'/f$는 정칙함수이므로 원시함수를 갖고, 정칙 로그와 정칙 n제곱근의 (1)의 (iii)에 의해 $f$의 정칙 로그가 있다.

*(라)이면 (마), (마)이면 (바), (바)이면 (사).* 첫째는 같은 항목의 (4)의 (i)이고, 둘째와 셋째는 $n = 2$로 두면 된다.

*(사)이면 (라).* (사)의 $n$을 쓰고, $f$를 $U$ 위의 값이 $0$이 되지 않는 정칙함수, $\Gamma$를 상이 $U$의 부분집합인 닫힌 경로열이라 하자. 모든 자연수 $m$에 대하여 $g^{n^m} = f$인 정칙함수 $g : U \to \mathbb{C}$가 있음을 $m$에 대한 귀납으로 보인다. $m = 1$이면 (사)이다. $g^{n^m} = f$이면 $g$의 값은 $0$이 아니므로 (사)에 의해 $k^n = g$인 정칙함수 $k$가 있고 $k^{n^{m+1}} = (k^n)^{n^m} = f$이다.

정수성에 의해 $\int_\Gamma f'/f = 2\pi i N$인 정수 $N$이 있다. 자연수 $m$에 대하여 $g^{n^m} = f$인 $g$를 하나 쓰면, 정칙 로그와 정칙 n제곱근의 (2)의 (ii)에 의해 $f'/f = n^m g'/g$이고, 정수성에 의해 $\int_\Gamma g'/g = 2\pi i N'$인 정수 $N'$이 있으므로 $N = n^m N'$이다. 따라서 모든 자연수 $m$에서 $n^m$은 $N$을 나눈다. $N \ne 0$이면 $n^m \le |N|$이 모든 $m$에서 성립하는데, $n \ge 2$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해 $n^m \ge 1 + m(n - 1) \ge m + 1$이고, 이것은 $m = |N|$에서 어긋난다. 그러므로 $N = 0$이다. $\Gamma$는 아무 닫힌 경로열이었으므로 같은 항목의 (6)에 의해 $f$의 정칙 로그가 있다.

이로써 (라), (마), (바), (사)가 서로 같은 말이다.

*(바)이면 (아).* $U \ne \mathbb{C}$이면 $U$는 [[bounded-injective-function-from-square-roots|제곱근 성질을 갖는]] 영역이고 공집합이 아니므로, 리만 사상 정리의 (2)에 의해 $U$는 $\mathbb{D}$와 쌍정칙이다.

*(아)이면 (자).* 쌍정칙 함수는 위상동형사상이므로(쌍정칙 함수의 (3)) $\mathbb{C}$가 $\mathbb{D}$와 위상동형임을 보이면 된다. $z \in \mathbb{C}$에서의 값이 $h(z) = z/(1 + |z|)$인 함수는 $|h(z)| = |z|/(1 + |z|) < 1$이므로 $\mathbb{C}$에서 $\mathbb{D}$로 가고, $w \in \mathbb{D}$에서의 값이 $k(w) = w/(1 - |w|)$인 함수는 $\mathbb{D}$에서 $\mathbb{C}$로 간다. $1 - |h(z)| = 1/(1 + |z|)$이므로 $k(h(z)) = z$이고, $1 + |k(w)| = 1/(1 - |w|)$이므로 $h(k(w)) = w$이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (2), (3), (4)에 의해 $h$와 $k$는 연속이다. 따라서 위상동형사상의 (5)에 의해 $h$는 위상동형사상이다.

*(자)이면 (차).* 축약가능한 공간의 (6)의 (ii)에 의해 $\mathbb{D} = B(0, 1)$은 축약가능하다. 위상동형인 두 공간은 호모토피 동치이고([[homotopy-equivalence|호모토피 동치]]의 (1)) 축약가능한 공간의 (3)에 의해 $U$도 축약가능하다.

*(차)이면 (가).* 축약가능한 공간의 (2)이다.

여기까지로 (가)–(차)는 모두 같은 말이다: (가)에서 (나), (라), (바), (아), (자), (차)를 거쳐 (가)로 돌아오고, (다)는 (나)와, (마)와 (사)는 (라)와 같은 말이다.

*(가)이면 (카).* 조화켤레의 (4)이다.

*(카)이면 (라).* $f$가 $U$ 위의 값이 $0$이 되지 않는 정칙함수라 하자. 조화함수와 정칙함수의 (6)에 의해 $u(z) = \ln|f(z)|$인 함수 $u : U \to \mathbb{R}$는 조화함수이고, (카)에 의해 $F(z) = u(z) + v(z)\,i$가 정칙함수가 되는 $v : U \to \mathbb{R}$가 있다. $z$에서의 값이 $k(z) = f(z)\exp(-F(z))$인 함수 $k$는 정칙함수이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $U$의 모든 $z$에서
$$
|k(z)| = |f(z)|\exp(-\ln|f(z)|) = 1
$$
이다. 둘째 등호는 [[exponential-function|지수함수]]의 (1)이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $k\overline{k} = 1$([[complex-conjugate|켤레복소수]])이므로 $\overline{k} = 1/k$이고 이것은 정칙함수이다. $U$가 영역이므로 영역과 도함수가 0 인 함수의 (5)의 (ii)에 의해 $k$는 상수이다. 그 값은 $0$이 아니므로 복소 지수함수의 상의 (1)에 의해 $\exp(C)$와 같은 복소수 $C$가 있다. 그러면 $f(z) = \exp(F(z) + C)$이고, $z$에서의 값이 $F(z) + C$인 함수는 $f$의 정칙 로그이다.

**(2)의 증명.** (i) 공집합은 단일연결이므로 (가)이다. $\emptyset$ 위의 함수는 공집합 하나뿐이고, 이 함수는 정칙함수이며 자기 자신의 원시함수, 정칙 로그, 정칙 $n$제곱근이므로 (나), (라)–(사)이다. $\emptyset$ 위의 조화함수도 하나뿐이고 자신의 조화켤레이므로 (카)이다. 경로열의 상은 공집합이 아니므로(경로의 (1)) 상이 $\emptyset$의 부분집합인 경로열이 없고 (다)이다. $\emptyset \ne \mathbb{C}$이고 $\emptyset$과 $\mathbb{D}$ 사이에는 전단사가 없으므로 (아)와 (자)가 아니다. 축약가능한 공간은 정의에 의해 공집합이 아니므로 (차)도 아니다.

(ii) $U$는 연결 부분집합이 아니다. (가)나 (차)이면 $U$는 경로연결이므로([[simply-connected-space|단일연결 공간]]의 정의와 축약가능한 공간의 (2)) 연결이다([[path-connected-space|경로연결 공간]]의 (3)). $\mathbb{D}$는 연결이고 연결은 위상동형으로 옮겨지므로([[connected-space|연결공간]]의 (7)) (자)이면 $U$는 연결이다. (아)이면 $U = \mathbb{C}$이거나 $U$는 $\mathbb{D}$와 위상동형이므로 역시 연결이다. 모두 가정에 어긋난다.

(iii) $U$는 열린집합의 합집합이므로 열린집합이다. $U_1$과 $U_2$는 공집합이 아니고 서로소인 열린집합이며 합집합이 $U$이므로 $U$는 연결이 아니다(연결공간의 (2)). $j = 1$, $2$에 대하여 $f_j : U_j \to \mathbb{C}$가 정칙함수이면, $U_j$에서 $f_j$와 같은 값을 갖는 함수 $U \to \mathbb{C}$가 하나 있고 이것은 정칙함수이며 도함수도 조각마다의 도함수이다(복소 미분의 (4)의 (ii)). $f : U \to \mathbb{C}$가 정칙함수이면 (1)에 의해 $f|_{U_1}$과 $f|_{U_2}$가 원시함수를 갖고, 둘을 붙인 함수는 $f$의 원시함수이다. 따라서 (나)이다. (라)–(사)도 정칙 로그나 정칙 $n$제곱근을 붙여서 얻는다. (다)는 (나)와 복소 원시함수와 경로 적분의 (3)에서 나온다. $u$가 $U$ 위의 조화함수이면 조화함수와 정칙함수의 (1)의 (iii)에 의해 $u|_{U_j}$는 조화함수이고, 그 조화켤레 $v_j$를 붙인 함수를 $v$라 하면 $u + vi$는 두 정칙함수를 붙인 것이므로 정칙함수이다. 따라서 (카)이다.

**(3)의 증명.** (i) 앞은 (1)의 (가)와 (아)이고, 뒤는 [[injective-entire-functions|단사인 정함수]]의 (5)이다.

(ii) 둘 다 $\mathbb{C}$이면 항등함수가 쌍정칙 함수이고, 둘 다 $\mathbb{C}$가 아니면 둘 다 $\mathbb{D}$와 쌍정칙이므로 서로 쌍정칙이다(쌍정칙 함수의 (1), (2)). 하나만 $\mathbb{C}$이면 단사인 정함수의 (5)에 의해 쌍정칙이 아니다.

(iii) (1)의 (자)에 의해 둘 다 $\mathbb{D}$와 위상동형이다.
:::

## 예시와 반례

:::example[평면에서 다른 단일연결 영역으로 가는 정칙함수]
$V$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $f : \mathbb{C} \to V$가 정칙함수라 합시다. (3)의 (i)에 의해 쌍정칙 함수 $k : V \to \mathbb{D}$가 있고, $k \circ f$는 $\mathbb{C}$에서 $\mathbb{D}$로 가는 정칙함수이므로 [[riemann-mapping-theorem|리만 사상 정리]]의 (5)에 의해 상수함수입니다. $k$가 단사이므로 $f$도 상수함수입니다. $V$가 아무리 넓어도, 예컨대 반직선 하나만 뺀 평면이어도 그렇습니다.
:::

:::example[제곱근 하나로 단일연결이 아님을 알기]
$U = \{z \in \mathbb{C} : 1 < |z| < 2\}$에서 $f(z) = z$는 값이 $0$이 되지 않지만 정칙 제곱근이 없습니다([[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 (7)의 (ii)). (1)에 의해 이 하나로 $U$에 대해 (가)–(카)가 모두 거짓임을 압니다. $U$에서 $\ln|z|$에는 조화켤레가 없고, $1/z$에는 원시함수가 없습니다.
:::

:::counterexample[떨어진 두 원판]
$U = B(0, 1) \cup B(3, 1)$에서는 모든 정칙함수가 원시함수를 갖고 값이 $0$이 되지 않는 모든 정칙함수가 정칙 제곱근을 갖습니다((2)의 (iii)). 그러나 $U$는 연결이 아니어서 단일연결이 아니고 $\mathbb{D}$와 쌍정칙도 아닙니다. 로그의 차가 상수 하나라는 것도 여기서는 깨집니다. $f = 1$의 정칙 로그에는 $B(0, 1)$에서 $0$이고 $B(3, 1)$에서 $2\pi i$인 함수가 있습니다.
:::

:::counterexample[모든 정칙함수가 아니라 한 함수만 볼 때]
$U = \mathbb{C} - \{0\}$에서 $f(z) = z^2$은 정칙 제곱근 $z$를 갖고, $1/z^2$은 원시함수 $-1/z$를 갖습니다. 그래도 $U$는 단일연결이 아닙니다. (1)의 조건들은 "모든 정칙함수"를 말합니다.
:::

## 확인 질문

:::check[$U$ 위의 값이 $0$이 되지 않는 모든 정칙함수가 정칙 세제곱근을 갖는 영역 $U$에서는 정칙 제곱근도 언제나 있습니까?]
있습니다. $U$가 공집합이 아니면 (사)의 $n = 3$이므로 (바)입니다. 공집합이면 (2)의 (i)에 의해 (바)입니다. 증명은 세제곱근에서 곧바로 제곱근으로 가지 않고 로그를 거칩니다. 세제곱근을 되풀이하면 모든 $3^m$제곱근이 있어 $f'/f$의 적분이 $0$이 되고, 그래서 로그가 있고, 로그에서 제곱근이 나옵니다.
:::

:::check[$\mathbb{C}$와 $\mathbb{D}$는 (1)의 조건 가운데 어느 것으로 구별됩니까?]
어느 것으로도 구별되지 않습니다. 둘은 열한 조건을 모두 만족합니다. (아)는 두 경우를 "이거나"로 묶어 놓았습니다. 둘을 가르는 것은 [[injective-entire-functions|단사인 정함수]]의 (5)이고, 그 까닭은 원판에는 상수함수가 아닌 유계 정칙함수가 있고 평면에는 없다는 것입니다.
:::
