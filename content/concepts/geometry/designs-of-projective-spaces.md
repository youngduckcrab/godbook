---
title: 유한체 위의 사영공간에서 얻는 설계
title_en: Designs from Projective Spaces over Finite Fields
aliases: [유한 사영공간, 사영공간의 점과 초평면의 설계, "PG(d,q)", finite projective space, point-hyperplane design, designs from projective geometry]
kind: theorem
field: geometry
msc: ["51E20", "05B05", "05B25"]
level: undergrad
summary: 유한체 위의 벡터공간에서 1차원 부분공간을 점으로, 차원이 일정한 부분공간을 블록으로 삼으면 블록 설계가 된다. 2차원 부분공간을 쓰면 두 점마다 블록이 하나이고, 차원이 하나 작은 부분공간을 쓰면 블록의 개수가 점의 개수와 같다.
proof: full
requires: [set-operations, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, injective-surjective-bijective, power-set, prime-number, well-ordering-principle, integer-cancellation, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, subspace-sum-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, order-of-a-finite-field, q-binomial-coefficient, number-of-subspaces-over-finite-field, finite-projective-plane, finite-projective-plane-examples, block-design, fisher-inequality, complementary-design]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, Example 1.3, p.8; 1.7절, 연습문제 (2)와 그 풀이, p.25"
    checked: original
    note: "3차원 이상인 벡터공간의 1차원 부분공간을 점, 2차원 부분공간을 블록으로 하는 2-((q^d − 1)/(q − 1), q + 1, 1) 설계와, 3차원일 때 위수 q 인 사영평면이라는 것이 나온다. (4)와 (6)이다. 출처의 d 는 벡터공간의 차원이어서 이 항목의 d 보다 1 이 크다. Example 1.3 은 더 큰 차원의 부분공간도 2-설계를 준다고만 적는다. (3)은 그 증명이다. 점과 초평면의 매개변수는 연습문제 (2)의 풀이에 있고, 거기서는 개수를 세거나 일반선형군의 추이성을 써서 얻는다고 적는다. (5)이다."
  - ref: nica-spectral-graph-theory
    loc: "5장, Proposition 5.6, p.25; Corollary 5.7, p.26; Theorem 5.9와 증명, Example 5.10, p.27"
    checked: original
    note: "Proposition 5.6 과 Corollary 5.7 은 k차원 부분공간의 개수와, 주어진 부분공간을 포함하는 부분공간의 개수를 q-이항계수로 적는다. (2)와 (3)의 λ 를 식으로 적은 것이다. Theorem 5.9 는 점과 초평면의 관계에서 점의 개수, 초평면의 점의 개수, 두 초평면이 함께 갖는 점의 개수를 구한다. (5)이다. 출처의 n 은 벡터공간의 차원이어서 이 항목의 d 보다 1 이 크다. Example 5.10 은 n = 3 인 경우로 (6)에 해당한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절, Example 2.1.1 과 그 뒤의 문단, pp.30–31; 부록 A, Example A.0.2, p.A-3"
    checked: original
    note: "𝔽_q 위의 3차원 벡터공간의 1차원과 2차원 부분공간이 2-(q² + q + 1, q + 1, 1) 설계이고 위수 q 인 사영평면이라고 적는다. (6)이다. q = 2 이면 0 이 아닌 벡터를 점으로, {x, y, x + y} 를 직선으로 적는데, 예시 '열다섯 점의 두 설계'의 직선은 한 차원 높은 공간에서 같은 꼴이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.2절, Proposition 18.5 앞의 문단, p.192"
    checked: original
    note: "해밍 부호의 무게 3 인 원소가 이루는 슈타이너 삼중계를, 0 이 아닌 이진 벡터의 {x, y, x ⊕ y} 전체로 적는다. q = 2 일 때 (4)의 점과 직선의 설계이고, 예시 '열다섯 점의 두 설계'의 직선이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 원소가 $q$개인 [[order-of-a-finite-field|유한체]]이고 $d$가 $2$ 이상인 정수이며 $V$가 $F$ 위의 $d + 1$차원 [[vector-space-over-a-field|벡터공간]]이라 하자. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원은 [[dimension-over-a-field|체 위의 차원]], $2$-$(v, k, \lambda)$ 설계와 $b$, $r$은 [[block-design|블록 설계]]의 것이다. $0$ 이상인 정수 $j$에 대하여
$$
v_j = 1 + q + \cdots + q^j
$$
로 쓴다. 이 합의 항은 $j + 1$개이고, $v_0 = 1$, $v_1 = q + 1$이다.

**사영공간.** $V$의 $1$차원 부분공간 전체의 집합을 $X$라 하고, $V$의 부분공간 $W$에 대하여
$$
X_W = \{P \in X : P \subseteq W\}
$$
라 하자. $X$의 원소를 **점**, $W$가 $2$차원일 때 $X_W$를 **직선**, $W$가 $d$차원일 때 $X_W$를 **초평면**(hyperplane)이라 한다. 점과 이 집합들을 함께 $F$ 위의 $d$차원 **사영공간**(projective space)이라 하고, $V = F^{d+1}$일 때 $PG(d, q)$로도 쓴다. $1 \le s \le d - 1$인 정수 $s$에 대하여
$$
\begin{aligned}
\mathcal{L}_s = \{X_W : {}&W\text{는 } V\text{의} \\
&s + 1\text{차원 부분공간}\}
\end{aligned}
$$
으로 쓴다. 다음이 성립한다.

1. (점의 개수) $j \ge 1$이면 $v_j = 1 + q\,v_{j-1}$이고, $j \ge 0$이면 $(q - 1)v_j = q^{j+1} - 1$이다. $W$가 $V$의 $j + 1$차원 부분공간이면 $|X_W| = v_j$이다. 특히 $|X| = v_d$이다. $W \ne W'$이면 $X_W \ne X_{W'}$이다.
2. (어느 부분공간에서나 같은 개수) $V'$이 $F$ 위의 $m$차원 벡터공간이고 $1 \le i \le l \le m$이라 하자. $V'$의 $i$차원 부분공간 $U$를 포함하는 $V'$의 $l$차원 부분공간의 개수는 $U$를 어떻게 잡아도 같고 $1$ 이상이다.
3. (설계) $1 \le s \le d - 1$이면 $(X, \mathcal{L}_s)$는 $2$-$(v_d, v_s, \lambda)$ 설계이다. 여기서 $\lambda$는 $V$의 한 $2$차원 부분공간을 포함하는 $s + 1$차원 부분공간의 개수이다. 블록의 개수 $b$는 $V$의 $s + 1$차원 부분공간의 개수이고 $\lambda v_d(v_d - 1) = b\,v_s(v_s - 1)$이다.
4. (점과 직선) $(X, \mathcal{L}_1)$은 $2$-$(v_d, q + 1, 1)$ 설계이다. 한 점을 지나는 직선은 $v_{d-1}$개이고, 직선의 개수 $b$는 $(q + 1)b = v_d v_{d-1}$을 만족한다.
5. (점과 초평면) $(X, \mathcal{L}_{d-1})$은 $2$-$(v_d, v_{d-1}, v_{d-2})$ 설계이다. 여기서는 $b = v_d$이고 $r = v_{d-1}$이다. 곧 초평면의 개수는 점의 개수와 같고, 한 점을 지나는 초평면의 개수는 초평면 하나의 점의 개수와 같다. 서로 다른 두 초평면은 정확히 $v_{d-2}$개의 점을 함께 갖고, $v_{d-1} - v_{d-2} = q^{d-1}$이다.
6. ($d = 2$인 경우) $d = 2$이면 직선과 초평면은 같은 말이고, $(X, \mathcal{L}_1)$은 위수 $q$인 [[finite-projective-plane|유한 사영평면]]이다. $V = F^3$이면 이것은 [[finite-projective-plane-examples|유한 사영평면의 예]]의 (3)의 평면이다.
:::

:::english
Let $F$ be a finite field with $q$ elements, let $d \ge 2$ be an integer and let $V$ be a vector space over $F$ of dimension $d + 1$. For an integer $j \ge 0$ write $v_j = 1 + q + \cdots + q^j$.

**Projective space.** Let $X$ be the set of all $1$-dimensional subspaces of $V$, and for a subspace $W$ of $V$ let $X_W = \{P \in X : P \subseteq W\}$. The elements of $X$ are called **points**; $X_W$ is called a **line** if $\dim W = 2$ and a **hyperplane** if $\dim W = d$. The points together with these sets form the **projective space** of dimension $d$ over $F$, also written $PG(d, q)$ when $V = F^{d+1}$. For an integer $s$ with $1 \le s \le d - 1$ let $\mathcal{L}_s$ be the set of all $X_W$ with $W$ a subspace of $V$ of dimension $s + 1$. The following hold.

1. (Number of points) If $j \ge 1$ then $v_j = 1 + q\,v_{j-1}$, and if $j \ge 0$ then $(q - 1)v_j = q^{j+1} - 1$. If $W$ is a subspace of $V$ of dimension $j + 1$, then $|X_W| = v_j$. In particular $|X| = v_d$. If $W \ne W'$ then $X_W \ne X_{W'}$.
2. (The same number for every subspace) Let $V'$ be a vector space over $F$ of dimension $m$ and let $1 \le i \le l \le m$. The number of $l$-dimensional subspaces of $V'$ containing an $i$-dimensional subspace $U$ of $V'$ does not depend on $U$, and it is at least $1$.
3. (Designs) If $1 \le s \le d - 1$, then $(X, \mathcal{L}_s)$ is a $2$-$(v_d, v_s, \lambda)$ design, where $\lambda$ is the number of $(s + 1)$-dimensional subspaces containing a given $2$-dimensional subspace of $V$. The number $b$ of blocks is the number of $(s + 1)$-dimensional subspaces of $V$, and $\lambda v_d(v_d - 1) = b\,v_s(v_s - 1)$.
4. (Points and lines) $(X, \mathcal{L}_1)$ is a $2$-$(v_d, q + 1, 1)$ design. There are $v_{d-1}$ lines through each point, and the number $b$ of lines satisfies $(q + 1)b = v_d v_{d-1}$.
5. (Points and hyperplanes) $(X, \mathcal{L}_{d-1})$ is a $2$-$(v_d, v_{d-1}, v_{d-2})$ design with $b = v_d$ and $r = v_{d-1}$. That is, there are as many hyperplanes as points, and as many hyperplanes through a point as points on a hyperplane. Two distinct hyperplanes have exactly $v_{d-2}$ points in common, and $v_{d-1} - v_{d-2} = q^{d-1}$.
6. (The case $d = 2$) If $d = 2$, lines and hyperplanes are the same, and $(X, \mathcal{L}_1)$ is a finite projective plane of order $q$. If $V = F^3$, it is the plane of (3) of the examples of finite projective planes.
:::

## 직관

평면에서 두 점이 직선 하나를 정하듯, 원점을 지나는 서로 다른 두 직선은 원점을 지나는 평면 하나를 정합니다. 원점을 지나는 직선을 "점"이라 부르고 원점을 지나는 평면을 "직선"이라 부르면, 두 점을 지나는 직선이 하나라는 규칙이 저절로 생깁니다. 벡터공간의 차원이 $3$이면 이것이 유한 사영평면이고, 차원을 더 키우면 점은 많아지지만 규칙은 그대로입니다.

블록으로 더 큰 부분공간을 써도 고르기가 유지되는 까닭은 대칭입니다. 서로 다른 두 점은 $2$차원 부분공간 하나를 만들고, 어떤 $2$차원 부분공간이든 다른 $2$차원 부분공간으로 옮기는 동형사상이 있습니다. 이 사상은 부분공간을 같은 차원의 부분공간으로 옮기므로, 두 점을 담은 블록의 개수가 두 점의 자리에 따라 달라질 수 없습니다. 개수를 직접 세지 않고도 설계라는 것을 아는 셈입니다.

초평면에서는 숫자가 눈에 띄게 맞아떨어집니다. 부분공간의 개수는 차원 $1$과 차원 $d$에서 같으므로 초평면은 점만큼 있습니다. 블록이 점만큼 있는 것은 [[fisher-inequality|피셔 부등식]]이 허락하는 가장 적은 경우입니다.

## 증명

:::idea
두 점을 담은 블록은 두 점이 생성하는 $2$차원 부분공간을 포함하는 부분공간이다. 기저를 기저로 옮기는 동형사상으로 그 개수가 일정함을 보이고, 매개변수 사이의 등식으로 개수를 구한다.
:::

:::hint
(2)에서 $U$의 기저와 $U'$의 기저를 각각 전체의 기저로 늘리세요. 한 기저를 다른 기저로 옮기는 동형사상은 $U$를 포함하는 부분공간을 어디로 보냅니까?
:::

:::hint
(5)에서 $b = v$이면 $bk = vr$에서 $r = k$입니다. 이제 $r(k - 1) = \lambda(v - 1)$에 (1)의 $v_j = 1 + q\,v_{j-1}$을 넣으세요.
:::

:::proof
$q \ge 2$이다. $V$가 유한집합이므로 $V$의 부분집합 전체의 집합도 유한집합이고, 아래에서 세는 부분공간의 집합은 모두 유한집합이다. 정수의 계산과 부등식에는 [[prime-number|소수]]와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** $v_j$의 항에서 $1$을 떼고 나머지에서 $q$를 묶으면 $v_j = 1 + q\,v_{j-1}$이다. $q\,v_j = q + q^2 + \cdots + q^{j+1} = v_j - 1 + q^{j+1}$이므로 $(q - 1)v_j = q^{j+1} - 1$이다. $W$가 $j + 1$차원이면 $X_W$는 벡터공간 $W$의 $1$차원 부분공간 전체의 집합이다. [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (2)와 [[q-binomial-coefficient|q-이항계수]]의 (2)에 의해 그 개수는 $1 + q + \cdots + q^j = v_j$이다. $w \in W$, $w \ne 0$이면 $\operatorname{span}_F(w) \in X_W$이므로, $W$는 $X_W$의 원소를 모두 합한 집합에 $0$을 더한 것이다. 따라서 $X_W = X_{W'}$이면 $W = W'$이다.

**(2)의 증명.** $U$와 $U'$이 $V'$의 $i$차원 부분공간이라 하자. [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (2)에 의해 처음 $i$개가 $U$의 기저인 $V'$의 기저 $u_1, \dots, u_m$과, 처음 $i$개가 $U'$의 기저인 $V'$의 기저 $u'_1, \dots, u'_m$이 있다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (7)과 (4)에 의해, 두 기저의 좌표 동형사상을 이어 만든 동형사상 $g : V' \to V'$이 있어 모든 $k$에서 $g(u_k) = u'_k$이다. 같은 항목의 (2)에 의해 $g(U) = U'$이다. $W$가 $V'$의 $l$차원 부분공간이면 $g(W)$도 (2)와 (4)에 의해 $l$차원 부분공간이고, $U \subseteq W$이면 $U' \subseteq g(W)$이다. $g^{-1}$도 같은 성질을 가지므로, $W$를 $g(W)$로 보내는 함수는 $U$를 포함하는 $l$차원 부분공간 전체에서 $U'$을 포함하는 $l$차원 부분공간 전체로의 전단사이다. 따라서 두 개수가 같다. $\operatorname{span}_F(u_1, \dots, u_l)$은 $U$를 포함하는 $l$차원 부분공간이므로 그 개수는 $1$ 이상이다.

**(3)의 증명.** (1)에 의해 $|X| = v_d$이고 $\mathcal{L}_s$의 원소는 모두 원소가 $v_s$개이다. $1 \le s < d$이므로 $v_d > v_s \ge v_1 = q + 1 \ge 3$이다. $P, Q \in X$가 서로 다르다고 하자. $P \cap Q$는 $P$의 부분공간이다. 이것이 $\{0\}$이 아니면 $1$차원이고, 기저로 늘리기와 줄이기의 (5)에 의해 $P = P \cap Q = Q$가 되어 모순이다. 따라서 $P \cap Q = \{0\}$이고 [[subspace-sum-over-a-field|체 위의 부분공간의 합과 교집합]]의 (5)의 (iii)에 의해 $P + Q$는 $2$차원이다. 같은 항목의 (2)에 의해, $P$와 $Q$가 모두 $X_W$에 속하는 것은 정확히 $P + Q \subseteq W$일 때이다. (1)에 의해 서로 다른 $W$는 서로 다른 $X_W$를 주므로, $P$와 $Q$를 모두 담은 $\mathcal{L}_s$의 원소의 개수는 $P + Q$를 포함하는 $s + 1$차원 부분공간의 개수이다. (2)에 의해 이것은 $P$, $Q$와 무관한 수 $\lambda \ge 1$이다. 블록 설계의 (7)에 의해 $(X, \mathcal{L}_s)$는 $2$-$(v_d, v_s, \lambda)$ 설계이다. $b = |\mathcal{L}_s|$는 (1)에 의해 $s + 1$차원 부분공간의 개수이고, 마지막 등식은 블록 설계의 (2)이다.

**(4)의 증명.** $s = 1$이면 $P + Q$를 포함하는 $2$차원 부분공간은 기저로 늘리기와 줄이기의 (5)에 의해 $P + Q$뿐이므로 $\lambda = 1$이다. 블록 설계의 (1)에 의해 한 점을 지나는 직선의 개수 $r$는 $rq = v_d - 1 = q\,v_{d-1}$을 만족하므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]에 의해 $r = v_{d-1}$이다. $b(q + 1) = v_d r$이므로 $(q + 1)b = v_d v_{d-1}$이다.

**(5)의 증명.** $d - 1 \ge 1$이므로 (3)을 $s = d - 1$에 쓸 수 있다. 부분공간의 개수의 (4)에 의해 $V$의 $d$차원 부분공간의 개수는 $1$차원 부분공간의 개수와 같으므로 $b = v_d$이다. $v_{d-1}b = v_d r$에서 $r = v_{d-1}$이다. $r(k - 1) = \lambda(v - 1)$에 $k = v_{d-1}$, $v = v_d$를 넣으면 (1)에 의해
$$
v_{d-1} \cdot q\,v_{d-2} = \lambda \cdot q\,v_{d-1}
$$
이고 $q\,v_{d-1} \ne 0$이므로 $\lambda = v_{d-2}$이다. $v_{d-1} - v_{d-2} = q^{d-1}$은 $v_j$의 정의에서 나온다.

$W \ne W'$이 $V$의 $d$차원 부분공간이라 하자. 처음 $d$개가 $W'$의 기저인 $V$의 기저를 잡고, $x \in V$를 그 마지막 좌표로 보내는 선형사상을 $f : V \to F$라 하면 $\operatorname{Ker} f = W'$이다. $W$와 $W'$은 차원이 같고 서로 다르므로 $W \not\subseteq W'$이고, $f$를 $W$로 제한한 선형사상 $W \to F$의 상은 $\{0\}$이 아니다. $F$는 $1$차원이므로 상은 $F$이고, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)에 의해 이 사상의 핵 $W \cap W'$은 $d - 1$차원이다. $P$가 $X_W$와 $X_{W'}$에 모두 속하는 것은 정확히 $P \subseteq W \cap W'$일 때이므로, (1)에 의해 두 초평면이 함께 갖는 점은 $v_{d-2}$개이다.

**(6)의 증명.** $d = 2$이면 $2$차원 부분공간과 $d$차원 부분공간이 같은 말이다. $v_2 = q^2 + q + 1$이므로 (4)에 의해 $(X, \mathcal{L}_1)$은 $2$-$(q^2 + q + 1, q + 1, 1)$ 설계이고, 블록 설계의 (8)의 (i)에 의해 위수 $q$인 유한 사영평면이다. $V = F^3$이면 $X$와 $\mathcal{L}_1$의 정의가 유한 사영평면의 예의 (3)의 것과 같다.
:::

## 예시와 반례

:::example[열다섯 점의 두 설계]
$q = 2$, $d = 3$이면 $v_0 = 1$, $v_1 = 3$, $v_2 = 7$, $v_3 = 15$입니다. 점과 직선은 $2$-$(15, 3, 1)$ 설계이고 직선은 $15 \cdot 7 / 3 = 35$개입니다. 점과 초평면은 $2$-$(15, 7, 3)$ 설계이고 초평면은 $15$개입니다. 원소가 두 개인 체에서는 $1$차원 부분공간마다 $0$이 아닌 벡터가 하나뿐이므로, 점을 $\mathbb{Z}_2^4$의 $0$이 아닌 벡터로 보아도 됩니다. 그러면 직선은 $\{x, y, x + y\}$이고, 초평면은 예컨대 첫 좌표가 $0$인 벡터 일곱 개입니다.
:::

:::example[직선도 초평면도 아닌 블록]
$q = 2$, $d = 4$, $s = 2$이면 점은 $v_4 = 31$개이고 블록의 점은 $v_2 = 7$개입니다. $\mathbb{Z}_2^5$의 $3$차원 부분공간은 $155$개이므로 (3)의 등식에서 $\lambda \cdot 31 \cdot 30 = 155 \cdot 7 \cdot 6$이고 $\lambda = 7$입니다. 매개변수는 $2$-$(31, 7, 7)$입니다.
:::

:::counterexample[세 점마다 고르지는 않다]
점과 초평면의 설계는 두 점에 대해서는 고르지만 세 점에 대해서는 고르지 않습니다. $q = 2$, $d = 3$에서 $\{x, y, x + y\}$처럼 한 직선 위의 세 점을 담은 초평면은 두 점 $x$, $y$를 담은 초평면과 같으므로 $3$개입니다. 한 직선 위에 있지 않은 세 점은 $3$차원 부분공간을 생성하므로 그 셋을 담은 초평면은 $1$개입니다.
:::

:::counterexample[d = 1에서 설계가 되지 않는 까닭]
$V$가 $2$차원이면 점은 $q + 1$개이고, $2$차원 부분공간은 $V$뿐이어서 블록이 점 전체입니다. 블록 설계는 $v > k$를 요구하므로 이것은 설계가 아닙니다. 이 항목에서 $d \ge 2$라고 한 것은 이 때문입니다.
:::

## 확인 질문

:::check[$q = 3$, $d = 3$일 때 점과 초평면의 설계의 매개변수를 구하고 $r(k - 1) = \lambda(v - 1)$을 확인하세요.]
$v_1 = 4$, $v_2 = 13$, $v_3 = 40$이므로 $2$-$(40, 13, 4)$ 설계이고 $r = 13$입니다. $13 \cdot 12 = 156 = 4 \cdot 39$입니다.
:::

:::check[$q = 2$, $d = 3$인 점과 초평면의 설계의 여설계는 무엇입니까?]
$v - k = 8 \ge 2$이므로 [[complementary-design|여설계]]가 있고, $b - 2r + \lambda = 15 - 14 + 3 = 4$이므로 $2$-$(15, 8, 4)$ 설계입니다. 점을 $\mathbb{Z}_2^4$의 $0$이 아닌 벡터로 보면, 블록은 어떤 $3$차원 부분공간에 속하지 않는 벡터 여덟 개입니다.
:::
