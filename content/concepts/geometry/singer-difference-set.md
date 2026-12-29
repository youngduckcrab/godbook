---
title: 싱어 차이집합
title_en: Singer Difference Sets
aliases: [싱어의 정리, 싱어 순환, 유한체에서 얻는 순환 차이집합, Singer difference set, Singer's theorem, Singer cycle]
kind: theorem
field: geometry
msc: ["05B10", "51E20", "11T99"]
level: undergrad
summary: 유한체 F의 d+1차 확대체 E에서 곱셈군의 생성원을 거듭 곱하면 사영공간의 점이 하나의 순환으로 모두 옮겨진다. 초평면 하나에 드는 거듭제곱의 지수를 모으면 순환군의 차이집합이 되고, d가 2이면 위수 q인 사영평면을 주는 차이집합이다.
proof: full
requires: [set-operations, number-of-elements-is-unique, injective-surjective-bijective, image-of-finite-set, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, integer-cancellation, congruence-modulo-n, integers-modulo-n, number-groups, group-action, order-of-an-element, quotient-group, classification-of-cyclic-groups, field, subfield, extension-field, irreducible-polynomial, kronecker-theorem, order-of-a-finite-field, finite-multiplicative-subgroup-is-cyclic, existence-and-uniqueness-of-finite-fields, subfields-of-a-finite-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, finite-projective-plane, finite-projective-plane-examples, symmetric-design, difference-set, development-of-a-difference-set, designs-of-projective-spaces]
sources:
  - ref: kolsch-abelian-difference-sets
    loc: "1절 Introduction, p.1"
    checked: original
    note: "싱어가 1938년에 𝔽_q 위의 사영평면에서 순환군의 (q² + q + 1, q + 1, 1) 차이집합을 얻었다고 적고, S_j(q) = (q^j − 1)/(q − 1) 로 매개변수 (S_{d+2}(q), S_{d+1}(q), S_d(q)) 를 적는다(d ≥ 1). (5)이다. 출처의 d 는 이 항목의 d 보다 1 이 작다. 출처는 증명을 적지 않는다."
  - ref: nica-spectral-graph-theory
    loc: "5장, Theorem 5.11의 증명, p.27; Exercise 5.12와 그 뒤의 Notes, p.28"
    checked: original
    note: "Theorem 5.11 의 증명은 체 F 의 확대체 K 에서 원점을 지나는 직선을 순환군 K*/F* 의 원소로 보고, 대각합이 0 인 원소로 만든 부분집합 하나로 점과 초평면의 관계를 적는다. (1)과 (4)의 관점이고, 대각합이 0 인 원소 전체는 (2)의 W 의 한 경우이다. Exercise 5.12 는 1 부터 q² + q + 1 까지의 수 가운데 두 수의 차가 두 수를 정하는 q + 1 개를 찾는 문제이고, Notes 는 그것이 싱어의 정리에서 왔다고 적는다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "5.1절, Definition 5.1.4, p.119; Theorem 5.1.10, p.120"
    checked: original
    note: "위수가 n² + n + 1 이고 점 위에서 추이적인 자기동형사상이 있는 위수 n 인 사영평면을 cyclic 이라 하고, 소수의 거듭제곱 q 마다 위수 q 인 데자르그 평면이 cyclic 이라는 것을 싱어의 정리로 적는다. (5)의 (ii)를 자기동형사상으로 적은 것이고, 증명은 적지 않는다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.1절, Example 18.1, p.189"
    checked: original
    note: "2-(13, 4, 1) 설계의 블록 13개의 표이다. {1, 2, 4, 10} 을 법 13 으로 옮긴 것들이고, 이것은 (6)의 (ii)의 {0, 1, 3, 9} 에 1 을 더한 것이므로 예시 '열세 눈금의 시계'의 직선과 번호만 다르다. 출처는 차이집합으로 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 원소가 $q$개인 [[order-of-a-finite-field|유한체]]이고 $d$가 $2$ 이상인 정수라 하자. $E$가 $F$의 [[extension-field|확대체]]이고 유한 확대이며 $[E : F] = d + 1$이라 하자. $E$를 $F$ 위의 $d + 1$차원 [[vector-space-over-a-field|벡터공간]]으로 본다. $v_j = 1 + q + \cdots + q^j$과, $V = E$일 때의 점의 집합 $X$, 초평면 $X_W$는 [[designs-of-projective-spaces|유한체 위의 사영공간에서 얻는 설계]]의 것이다. 곧 $X$는 $E$의 $1$차원 $F$-부분공간 전체의 집합이다. $\mathbb{Z}_n$과 $[m]$은 [[integers-modulo-n|법 n의 정수]]의 것이고, 차이집합과 $D + g$는 [[difference-set|차이집합]]의 것이다.

$E^{\times}$는 순환군이다([[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (4)). 그 생성원 $a$를 하나 고르고 $v = v_d$라 하자. 다음이 성립한다.

1. (점과 지수) 정수 $m$에 대하여 $a^m \in F$인 것은 정확히 $v \mid m$일 때이다. $[m]$을 $\operatorname{span}_F(a^m)$으로 보내는 함수 $\varphi : \mathbb{Z}_v \to X$가 대표 $m$과 무관하게 정해지고, 전단사이다.
2. (**싱어 차이집합**) $W$가 $E$의 $d$차원 $F$-부분공간이라 하자.
   $$
   D_W = \{[m] \in \mathbb{Z}_v : a^m \in W\}
   $$
   은 대표와 무관하게 정해지고, $\mathbb{Z}_v$의 $(v_d, v_{d-1}, v_{d-2})$ 차이집합이다. $\varphi$는 $D_W$를 초평면 $X_W$로 옮긴다.
3. (옮긴 것과 다른 초평면) $a^mW = \{a^mw : w \in W\}$이면 $D_W + [m] = D_{a^mW}$이다. $W$를 하나 고정하면, $E$의 $d$차원 $F$-부분공간 $W'$마다 $D_{W'} = D_W + g$인 $g \in \mathbb{Z}_v$가 정확히 하나 있다. 따라서 $\varphi$는 $D_W$의 전개를 점과 초평면의 설계로 옮긴다.
4. (곱셈으로 쓴 꼴) 군 $H = E^{\times}/F^{\times}$는 원소가 $v$개인 순환군이고, $\gamma([m]) = a^mF^{\times}$인 함수 $\gamma : \mathbb{Z}_v \to H$는 군의 동형사상이다. $W$가 (2)의 것이고 $S = \{wF^{\times} : w \in W,\ w \ne 0\}$이면 $\gamma$는 $D_W$를 $S$로 옮긴다. 따라서 $|S| = v_{d-1}$이고, 항등원이 아닌 $h \in H$마다 $s(s')^{-1} = h$인 $(s, s') \in S \times S$가 정확히 $v_{d-2}$개이다.
5. (있는 매개변수) $p$가 소수이고 $r$이 자연수이며 $q = p^r$이라 하자.
   - (i) $d \ge 2$인 모든 정수 $d$에 대하여 $\mathbb{Z}_{v_d}$의 $(v_d, v_{d-1}, v_{d-2})$ 차이집합이 있다.
   - (ii) 특히 $\mathbb{Z}_{q^2+q+1}$의 $(q^2 + q + 1, q + 1, 1)$ 차이집합 $D$가 있고, $D + g$ 전체를 직선으로 하면 $\mathbb{Z}_{q^2+q+1}$은 위수 $q$인 [[finite-projective-plane|유한 사영평면]]이다.
6. (작은 두 예) $L$, $\iota$, $\alpha$는 [[kronecker-theorem|크로네커 정리]]의 설정의 것이고, $E = L$, $F = \iota(\mathbb{Z}_p)$, $a = \alpha$, $W = \operatorname{span}_F(1, \alpha)$라 하자.
   - (i) $p = 2$이고 $h = X^3 + X + [1] \in \mathbb{Z}_2[X]$이면 $E$는 원소가 $8$개인 체이고, $\alpha$는 $E^{\times}$의 생성원이며 $\alpha^3 = \alpha + 1$이다. $D_W = \{[0], [1], [3]\}$은 $\mathbb{Z}_7$의 $(7, 3, 1)$ 차이집합이다.
   - (ii) $p = 3$이고 $h = X^3 - X + [1] \in \mathbb{Z}_3[X]$이면 $E$는 원소가 $27$개인 체이고, $\alpha$는 $E^{\times}$의 생성원이며 $\alpha^3 = \alpha - 1$, $\alpha^9 = \alpha + 1$이다. $D_W = \{[0], [1], [3], [9]\}$는 $\mathbb{Z}_{13}$의 $(13, 4, 1)$ 차이집합이다.
:::

:::english
Let $F$ be a finite field with $q$ elements, let $d \ge 2$ be an integer, and let $E$ be a finite extension field of $F$ with $[E : F] = d + 1$. Regard $E$ as a vector space of dimension $d + 1$ over $F$. Let $v_j = 1 + q + \cdots + q^j$, let $X$ be the set of all $1$-dimensional $F$-subspaces of $E$, and for a $d$-dimensional $F$-subspace $W$ let $X_W$ be the hyperplane of all $P \in X$ with $P \subseteq W$. The group $E^{\times}$ is cyclic. Fix a generator $a$ and put $v = v_d$. The following hold.

1. (Points and exponents) For an integer $m$ we have $a^m \in F$ if and only if $v \mid m$. The map $\varphi : \mathbb{Z}_v \to X$ sending $[m]$ to $\operatorname{span}_F(a^m)$ is well defined and bijective.
2. (**Singer difference sets**) Let $W$ be a $d$-dimensional $F$-subspace of $E$. The set $D_W = \{[m] \in \mathbb{Z}_v : a^m \in W\}$ is well defined and is a $(v_d, v_{d-1}, v_{d-2})$ difference set in $\mathbb{Z}_v$. The map $\varphi$ carries $D_W$ onto the hyperplane $X_W$.
3. (Translates and the other hyperplanes) If $a^mW = \{a^mw : w \in W\}$, then $D_W + [m] = D_{a^mW}$. For a fixed $W$ and every $d$-dimensional $F$-subspace $W'$ of $E$ there is exactly one $g \in \mathbb{Z}_v$ with $D_{W'} = D_W + g$. Hence $\varphi$ carries the development of $D_W$ to the design of points and hyperplanes.
4. (Multiplicative form) The group $H = E^{\times}/F^{\times}$ is cyclic with $v$ elements, and the map $\gamma : \mathbb{Z}_v \to H$ with $\gamma([m]) = a^mF^{\times}$ is a group isomorphism. If $W$ is as in (2) and $S = \{wF^{\times} : w \in W,\ w \ne 0\}$, then $\gamma$ carries $D_W$ onto $S$. Hence $|S| = v_{d-1}$, and for every $h \in H$ other than the identity there are exactly $v_{d-2}$ pairs $(s, s') \in S \times S$ with $s(s')^{-1} = h$.
5. (Parameters that occur) Let $p$ be a prime, let $r$ be a natural number and let $q = p^r$.
   - (i) For every integer $d \ge 2$ there is a $(v_d, v_{d-1}, v_{d-2})$ difference set in $\mathbb{Z}_{v_d}$.
   - (ii) In particular there is a $(q^2 + q + 1, q + 1, 1)$ difference set $D$ in $\mathbb{Z}_{q^2+q+1}$, and with all $D + g$ as lines, $\mathbb{Z}_{q^2+q+1}$ is a finite projective plane of order $q$.
6. (Two small examples) Let $L$, $\iota$, $\alpha$ be as in the setting of Kronecker's theorem, and put $E = L$, $F = \iota(\mathbb{Z}_p)$, $a = \alpha$ and $W = \operatorname{span}_F(1, \alpha)$.
   - (i) If $p = 2$ and $h = X^3 + X + [1] \in \mathbb{Z}_2[X]$, then $E$ is a field with $8$ elements, $\alpha$ generates $E^{\times}$ and $\alpha^3 = \alpha + 1$. The set $D_W = \{[0], [1], [3]\}$ is a $(7, 3, 1)$ difference set in $\mathbb{Z}_7$.
   - (ii) If $p = 3$ and $h = X^3 - X + [1] \in \mathbb{Z}_3[X]$, then $E$ is a field with $27$ elements, $\alpha$ generates $E^{\times}$, $\alpha^3 = \alpha - 1$ and $\alpha^9 = \alpha + 1$. The set $D_W = \{[0], [1], [3], [9]\}$ is a $(13, 4, 1)$ difference set in $\mathbb{Z}_{13}$.
:::

## 직관

벡터공간 $F^{d+1}$에는 덧셈과 스칼라배밖에 없습니다. 그런데 같은 벡터공간을 체 $E$로 보면 원소끼리 곱할 수 있습니다. 생성원 $a$를 곱하는 것은 $F$ 위의 선형사상이므로 원점을 지나는 직선을 원점을 지나는 직선으로, 초평면을 초평면으로 옮깁니다.

$a$를 거듭 곱하면 $1, a, a^2, \dots$이 $E$의 $0$이 아닌 원소를 모두 지나므로, 원점을 지나는 직선도 모두 지납니다. $a^v$에서 처음으로 $F$의 원소가 되어 출발한 직선으로 돌아오고, 그사이에는 같은 직선을 두 번 지나지 않습니다. 사영공간의 점 $v$개가 시계의 눈금처럼 한 바퀴로 늘어서는 것입니다. 이 눈금으로 읽으면 $a$를 곱하는 일은 $1$을 더하는 일이 됩니다.

초평면 하나가 차지하는 눈금을 모으면 $D_W$입니다. $D_W$를 한 칸 돌리면 다른 초평면의 눈금이 되고, 한 바퀴 돌리면 모든 초평면이 한 번씩 나옵니다. 서로 다른 두 초평면이 언제나 같은 개수의 점을 함께 가지므로, $D_W$와 그것을 돌린 것도 언제나 같은 개수의 눈금을 함께 갖습니다. 이것이 차이집합의 조건입니다.

## 증명

:::idea
순환군 $\mathbb{Z}_v$가 $a$의 거듭제곱을 곱하는 것으로 점에 작용한다. 두 점마다 한 점을 다른 점으로 옮기는 원소가 하나뿐이고 초평면은 초평면으로 가므로, 아벨군이 점을 고르게 옮기는 대칭 설계는 차이집합에서 나온다는 사실을 쓴다.
:::

:::hint
$F^{\times}$의 원소는 $x^{q-1} = 1$인 $x$입니다. $a^m$이 이 식을 만족하는 것은 $m$이 어떤 수의 배수일 때입니까?
:::

:::hint
$[m]$이 점 $P$를 $a^mP$로 옮긴다고 하세요. $a^v \in F$이면 $a^vP$는 무엇입니까?
:::

:::proof
정수의 계산과 부등식에는 [[prime-number|소수]]와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. 사영공간에서 얻는 설계의 항목을 "사영공간 항목"이라 부른다. 그 (1)을 $W = V = E$에 쓰면 $|X| = v$이다.

**(1)의 증명.** $E$의 $0$이 아닌 원소마다 그것이 생성하는 $1$차원 부분공간이 하나 있고 $1$차원 부분공간마다 $0$이 아닌 원소가 $q - 1$개이므로 $|E^{\times}| = (q - 1)v$이다. 체의 곱셈군의 유한 부분군은 순환군이다의 (4)에 의해 $\operatorname{ord}(a) = (q - 1)v$이다. $F^{\times}$는 $E^{\times}$의 원소가 $q - 1$개인 부분군이므로([[subfield|부분체]]의 (3)의 (ii)), 같은 항목의 (3)에 의해 $F^{\times} = \{x \in E : x^{q-1} = 1\}$이다. 따라서 $a^m \in F$인 것은 정확히 $a^{m(q-1)} = 1$일 때이고, [[order-of-an-element|원소의 위수]]의 (2)에 의해 정확히 $(q - 1)v \mid m(q - 1)$일 때, 곧 $v \mid m$일 때이다. 마지막은 $q - 1 \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]에서 나온다.

$\operatorname{span}_F(a^m) = \operatorname{span}_F(a^l)$인 것은 정확히 $a^m = ca^l$인 $c \in F$가 있을 때, 곧 $a^{m-l} \in F$일 때이다. 이것은 $v \mid m - l$, 곧 $[m] = [l]$과 같다. 그러므로 $\varphi$는 대표와 무관하게 정해지고 단사이다. $|\mathbb{Z}_v| = v = |X|$이므로 $\varphi$는 전단사이다.

**(2)의 증명.** $[m] = [l]$이면 (1)에 의해 $a^m$은 $a^l$에 $F$의 $0$이 아닌 원소를 곱한 것이므로, $a^m \in W$인 것과 $a^l \in W$인 것은 같다. 따라서 $D_W$는 대표와 무관하게 정해진다. $a^m \in W$인 것은 정확히 $\operatorname{span}_F(a^m) \subseteq W$일 때이므로 $\varphi$는 $D_W$를 $X_W$로 옮긴다.

$m$이 정수이고 $U$가 $E$의 $F$-부분공간일 때 $a^mU = \{a^mu : u \in U\}$라 하자. $x$를 $a^mx$로 보내는 함수 $E \to E$는 $F$-선형사상이고, $x$를 $a^{-m}x$로 보내는 함수가 그 역함수이므로 동형사상이다. 따라서 $a^mU$는 $U$와 차원이 같은 부분공간이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)와 (4)). $c \in F$, $c \ne 0$이면 $cU = U$이므로, (1)에 의해 $a^mU$는 $[m] \in \mathbb{Z}_v$로 정해진다. $P \in X$에 대하여
$$
[m] \cdot P = a^mP
$$
로 정하면 $[0] \cdot P = P$이고 $([m] + [l]) \cdot P = a^{m+l}P = [m] \cdot ([l] \cdot P)$이므로 $\mathbb{Z}_v$는 $X$에 [[group-action|작용]]한다. [[development-of-a-difference-set|차이집합의 전개]]의 (4)의 가정을 확인하자.

- 사영공간 항목의 (5)에 의해 점과 초평면은 $2$-$(v_d, v_{d-1}, v_{d-2})$ 설계이고 블록의 개수가 $v_d$이므로 [[symmetric-design|대칭 설계]]이다. $v_d - v_{d-1} = q^d \ge 4$이므로 $v_{d-1} < v_d - 1$이다.
- $P, Q \in X$라 하자. (1)에 의해 $P = \varphi([l])$, $Q = \varphi([l'])$인 $[l]$, $[l']$이 하나씩 있다. $[m] \cdot P = \varphi([m] + [l])$이므로 $[m] \cdot P = Q$인 $[m]$은 $[l'] - [l]$ 하나이다.
- $U$가 $d$차원 부분공간이면 $\{[m] \cdot P : P \in X_U\} = X_{a^mU}$이고, $a^mU$는 $d$차원이므로 이것은 초평면이다.

그 (4)를 점 $x_0 = \operatorname{span}_F(1)$과 블록 $X_W$에 쓴다. $[m] \cdot x_0 = \operatorname{span}_F(a^m) = \varphi([m])$이 $X_W$에 속하는 것은 정확히 $[m] \in D_W$일 때이므로, $D_W$는 $\mathbb{Z}_v$의 $(v_d, v_{d-1}, v_{d-2})$ 차이집합이다.

**(3)의 증명.** $[l] \in D_W + [m]$인 것은 정확히 $a^{l-m} \in W$일 때, 곧 $a^l \in a^mW$일 때이다. 따라서 $D_W + [m] = D_{a^mW}$이다. $\varphi$는 $D_W + g$를 $\{g \cdot P : P \in X_W\}$로 옮기고, 전개의 (4)의 마지막 문장에 의해 $g$에 이 블록을 대응시키는 함수는 $\mathbb{Z}_v$에서 초평면 전체의 집합으로의 전단사이다. $\varphi$는 $D_{W'}$을 $X_{W'}$으로 옮기는 전단사이므로, $D_{W'} = D_W + g$인 $g$는 $W'$마다 정확히 하나이다.

**(4)의 증명.** $E^{\times}$는 아벨군이므로 $F^{\times}$는 정규부분군이다. [[quotient-group|몫군]]의 (4)와 (5)에 의해 $H$는 $aF^{\times}$를 생성원으로 갖는 순환군이고 $|H| = (q - 1)v / (q - 1) = v$이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $\gamma$는 정해지고 동형사상이다. $W$의 $0$이 아닌 원소는 모두 $a^m$의 꼴이고 $a^m \in W$인 것은 정확히 $[m] \in D_W$일 때이므로 $\gamma$는 $D_W$를 $S$로 옮긴다. $\gamma([m] - [l]) = \gamma([m])\gamma([l])^{-1}$이므로, $h = \gamma(g)$일 때 $s(s')^{-1} = h$인 $S \times S$의 쌍과 차가 $g$인 $D_W \times D_W$의 쌍이 하나씩 짝지어진다. $h$가 항등원이 아니면 $g \ne [0]$이므로 (2)에서 결론이 나온다.

**(5)의 증명.** (i) $n = r(d + 1)$이라 하자. [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $p^n$개인 체 $E$로서 소체 위의 차수가 $n$인 것이 있다. $r \mid n$이므로 [[subfields-of-a-finite-field|유한체의 부분체]]의 (2)에 의해 $E$는 원소가 $p^r = q$개인 부분체 $F$를 갖고, 그 (1)에 의해 $n = r \cdot [E : F]$, 곧 $[E : F] = d + 1$이다. $d$차원 $F$-부분공간 $W$를 하나 잡아 (2)를 쓴다. $E$의 기저의 처음 $d$개가 생성하는 부분공간이 그런 $W$이다.

(ii) $d = 2$이면 $v_2 = q^2 + q + 1$, $v_1 = q + 1$, $v_0 = 1$이므로 (i)과 전개의 (5)에서 나온다.

**(6)의 증명.** 두 다항식은 $\mathbb{Z}_p$ 안에 근이 없다. $h([0]) = [1]$이고, (i)에서는 $h([1]) = [3] = [1]$, (ii)에서는 $h([1]) = [1]$, $h([2]) = [8 - 2 + 1] = [1]$이기 때문이다. 차수가 $3$이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. 크로네커 정리의 (4)와 (2)의 (iii)에 의해 $|E| = p^3$이고 $1, \alpha, \alpha^2$은 $F$ 위의 $E$의 기저이므로 $[E : F] = 3$, $d = 2$이고 $W$는 $2$차원이다. 같은 항목의 (1)의 (iv)에 의해 $\alpha$는 $h$의 계수를 옮긴 다항식의 근이다.

(i) $E$에서 $-1 = 1$이므로 $\alpha^3 = \alpha + 1$이다. $E^{\times}$는 원소가 $7$개이고 $\alpha \ne 1$이므로, $\operatorname{ord}(\alpha)$는 $7$의 약수이고 $1$이 아니어서 $7$이다. 따라서 $\alpha$는 생성원이다. $v = 7$이고 $1$, $\alpha$, $\alpha^3 = \alpha + 1$은 $W$에 속한다. (2)에 의해 $|D_W| = v_1 = 3$이므로 $D_W = \{[0], [1], [3]\}$이다.

(ii) $\alpha^3 = \alpha - 1$이다. $E$의 표수가 $3$이므로
$$
\begin{aligned}
\alpha^9 &= (\alpha - 1)^3 = \alpha^3 - 1 \\
&= \alpha - 2 = \alpha + 1
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
\alpha^{13} &= \alpha^9\alpha^3\alpha \\
&= (\alpha + 1)(\alpha - 1)\alpha \\
&= \alpha^3 - \alpha = -1
\end{aligned}
$$
이다. $E^{\times}$는 원소가 $26$개이므로 $\operatorname{ord}(\alpha)$는 $26$의 약수이다. $\alpha^{13} = -1 \ne 1$이므로 $1$도 $13$도 아니고, $1$과 $\alpha^2$이 일차독립이어서 $\alpha^2 \ne 1$이므로 $2$도 아니다. 따라서 $26$이고 $\alpha$는 생성원이다. $v = 13$이고 $1$, $\alpha$, $\alpha^3 = \alpha - 1$, $\alpha^9 = \alpha + 1$은 $W$에 속한다. (2)에 의해 $|D_W| = v_1 = 4$이므로 $D_W = \{[0], [1], [3], [9]\}$이다.
:::

## 예시와 반례

:::example[열세 눈금의 시계]
(6)의 (ii)의 $D = \{0, 1, 3, 9\}$에서 서로 다른 두 원소의 차를 법 $13$으로 모두 적으면 다음과 같습니다.

| 차 | 두 원소 | 차 | 두 원소 |
|---|---|---|---|
| $1$ | $1 - 0$ | $7$ | $3 - 9$ |
| $2$ | $3 - 1$ | $8$ | $9 - 1$ |
| $3$ | $3 - 0$ | $9$ | $9 - 0$ |
| $4$ | $0 - 9$ | $10$ | $0 - 3$ |
| $5$ | $1 - 9$ | $11$ | $1 - 3$ |
| $6$ | $9 - 3$ | $12$ | $0 - 1$ |

$1$부터 $12$까지 한 번씩 나옵니다. $D$를 $\mathbb{Z}_{13}$의 원소만큼 돌린 열세 개가 위수 $3$인 사영평면의 직선입니다. [[finite-projective-plane-examples|유한 사영평면의 예]]의 (2)에서 직접 확인한 $\{[0], [1], [3], [9]\}$가 원소가 $27$개인 체에서 나온 것입니다.
:::

:::example[차원이 하나 큰 예]
$X^4 + X + [1]$은 $\mathbb{Z}_2$ 안에 근이 없고, $\mathbb{Z}_2$ 위의 하나뿐인 이차 기약 다항식의 제곱 $(X^2 + X + [1])^2 = X^4 + X^2 + [1]$과도 다르므로 기약입니다. 이 다항식으로 만든 원소가 $16$개인 체에서 $\alpha^4 = \alpha + 1$입니다. $\alpha^3 \ne 1$이고 $\alpha^5 = \alpha^2 + \alpha \ne 1$이므로 $\alpha$의 위수는 $15$입니다. $W = \operatorname{span}_F(1, \alpha, \alpha^2)$에 드는 거듭제곱은 $1$, $\alpha$, $\alpha^2$, $\alpha^4 = \alpha + 1$, $\alpha^5 = \alpha^2 + \alpha$, $\alpha^8 = \alpha^2 + 1$, $\alpha^{10} = \alpha^2 + \alpha + 1$입니다. 따라서 $\{0, 1, 2, 4, 5, 8, 10\}$은 $\mathbb{Z}_{15}$의 $(15, 7, 3)$ 차이집합입니다.
:::

:::counterexample[초평면보다 작은 부분공간을 쓰면]
앞의 예에서 $W$ 대신 $2$차원 부분공간 $\operatorname{span}_F(1, \alpha)$를 쓰면 지수의 집합은 $\{0, 1, 4\}$입니다. 이 집합에서 나오는 차는 $1$, $3$, $4$와 $-1$, $-3$, $-4$뿐이고 $2$는 나오지 않습니다. 따라서 $\mathbb{Z}_{15}$의 차이집합이 아닙니다. 두 초평면은 언제나 같은 개수의 점을 함께 갖지만, 이 공간의 두 직선은 한 점에서 만나기도 하고 만나지 않기도 하기 때문입니다.
:::

:::counterexample[d = 1이면 차이집합이라 하지 않는다]
$[E : F] = 2$이면 $v_1 = q + 1$이고 $1$차원 부분공간 $W$에서 얻는 $D_W$는 원소가 하나입니다. 차이집합의 정의는 $1 < k$를 요구하므로 이것은 차이집합이 아닙니다. $d \ge 2$라는 가정은 여기에 쓰입니다.
:::

## 확인 질문

:::check[원소가 네 개인 체 $F$와 $[E : F] = 3$인 $E$에서 얻는 차이집합의 매개변수는 무엇입니까?]
$q = 4$, $d = 2$이므로 $v_2 = 21$, $v_1 = 5$, $v_0 = 1$이고 $\mathbb{Z}_{21}$의 $(21, 5, 1)$ 차이집합입니다. $k(k - 1) = 20 = v - 1$로 맞습니다.
:::

:::check[(6)의 (i)에서 $W$를 $\alpha W = \operatorname{span}_F(\alpha, \alpha^2)$으로 바꾸면 차이집합은 어떻게 바뀝니까?]
(3)에 의해 $1$을 더한 $\{[1], [2], [4]\}$가 됩니다. 직접 보아도 $\alpha$, $\alpha^2$과 $\alpha^4 = \alpha \cdot \alpha^3 = \alpha^2 + \alpha$가 $\alpha W$의 $0$이 아닌 원소 세 개입니다.
:::
