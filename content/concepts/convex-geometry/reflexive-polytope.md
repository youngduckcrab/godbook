---
title: 반사 다포체와 히비의 정리
title_en: Reflexive Polytopes and Hibi's Theorem
aliases: [반사 다포체, 히비의 정리, 대칭인 h*-벡터, reflexive polytope, Hibi's theorem, palindromic theorem]
kind: theorem
field: convex-geometry
msc: ["52B20"]
level: undergrad
summary: "원점이 내부에 있는 격자 다포체의 극쌍대가 다시 격자 다포체이면 반사 다포체라 한다. 이것은 늘린 다포체의 내부의 격자점이 한 단계 덜 늘린 다포체의 격자점과 늘 같다는 것과 같은 말이고, h*-벡터가 좌우 대칭이라는 것과도 같은 말이다."
requires: [direction-space-of-a-convex-set, standard-inner-product, polytope, extreme-point, face-of-a-polytope, relative-interior-of-a-polytope, polar-of-a-polytope, polytope-face-examples, lattice-polytope-and-counting-function, ehrhart-theorem, h-star-vector, ehrhart-examples, archimedean-property, ehrhart-macdonald-reciprocity]
proof: full
sources:
  - ref: braun-unimodality-ehrhart
    loc: "2.1 절의 정의와 Theorem 1 (Hibi), p.4, Gorenstein 뿔의 정의, p.5; 2.2 절 Example 2, p.5, Example 3, p.5–6"
    checked: original
    note: "출처는 원점을 내부에 갖는 격자 다포체의 극쌍대가 격자 다포체일 때 반사 다포체라 한다. Theorem 1 은 격자 다포체가 유니모듈러 동치까지 반사인 것이, 차원이 공간의 차원과 같고 내부에 격자점이 있으며 h*-벡터가 좌우 대칭인 것과 같은 말이라고 적고 증명은 하지 않는다. (4)가 이 꼴에 가까우나, 유니모듈러 동치 대신 평행이동만으로 적는다. 교차다포체와 좌표가 −1 과 1 사이인 정육면체가 서로의 극쌍대라는 것은 p.4 와 Example 3 에 있고 예시 '교차다포체와 정육면체' 와 같은 대상이다. 예시 '짝을 이루는 두 삼각형' 의 P 는 Example 2 의 단체에서 차원이 2 인 것이다. 확인 질문 '일차원의 반사 다포체' 의 답은 p.4 에 일차원에는 하나라고 적힌 것이다. (1)의 (c)는 p.5 의 조건 c + ℤ^(1+n) ∩ C = ℤ^(1+n) ∩ int(C) 를 다포체 위의 뿔에서 높이마다 읽은 것과 같은 발상이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.3 절 Example 2.7, p.7–8"
    checked: original
    note: "출처는 e_1, …, e_d 와 −(e_1 + ⋯ + e_d) 의 볼록 껍질을 표준 반사 단체라 하고 h*-다항식이 1 + x + ⋯ + x^d 이라고 적는다. 예시 '짝을 이루는 두 삼각형' 의 P 가 d = 2 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이고 $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$을 준다. $P \subseteq \mathbb{R}^d$는 $0 \in \operatorname{Int} P$인 [[lattice-polytope-and-counting-function|격자 다포체]]이다. 그러면 [[direction-space-of-a-convex-set|차원]]은 $\dim P = d$이다. $L_P$, $L_{P^\circ}$는 그 항목의 것이고 $h^*_i(P)$는 [[h-star-vector|h*-벡터]]의 것이다. $0P = \{0\}$으로 둔다.

$P^{\triangle}$은 $P$의 [[polar-of-a-polytope|극쌍대]]이다. $G_1, \dots, G_l$을 $P$의 서로 다른 [[face-of-a-polytope|패싯]] 전부라 하고, $a_i \in \mathbb{R}^d$를 극쌍대의 (4)에서 $G_i$에 짝지은 점이라 하자. 곧 $P$는 모든 $i$에서 $\langle a_i, x \rangle \le 1$인 $x$ 전체의 집합이고 $G_i = \{x \in P : \langle a_i, x \rangle = 1\}$이다.

**반사 다포체.** $P^{\triangle}$이 격자 다포체이면 $P$를 **반사 다포체**(reflexive polytope)라 한다. 이 말은 원점이 내부에 있는 격자 다포체에만 쓴다.

다음이 성립한다.

1. (히비의 정리) 다음은 서로 같은 말이다.
   - (a) $P$는 반사 다포체이다.
   - (b) $a_1, \dots, a_l$은 모두 격자점이다.
   - (c) $0$ 이상인 모든 정수 $n$에서 $\operatorname{Int}((n + 1)P)$의 격자점은 모두 $nP$에 든다.
   - (d) $0$ 이상인 모든 정수 $n$에서 $L_{P^\circ}(n + 1) = L_P(n)$이다.
   - (e) $0 \le i \le d$인 모든 정수 $i$에서 $h^*_i(P) = h^*_{d-i}(P)$이다.
2. (극쌍대도 반사이다) $P$가 반사 다포체이면 $P^{\triangle}$도 반사 다포체이다.
3. (내부의 격자점) $P$가 반사 다포체이면 $\operatorname{Int} P$의 격자점은 $0$뿐이다. $d \le 2$이면 거꾸로 $\operatorname{Int} P$의 격자점이 $0$뿐일 때 $P$는 반사 다포체이다.
4. (원점의 자리를 정하지 않은 꼴) $R \subseteq \mathbb{R}^d$가 $\dim R = d$인 격자 다포체라 하고, $b \in \mathbb{Z}^d$에 대하여 $R - b = \{x - b : x \in R\}$로 쓰자. $0 \in \operatorname{Int}(R - b)$이고 $R - b$가 반사 다포체인 $b \in \mathbb{Z}^d$가 있는 것은 정확히, $0 \le i \le d$인 모든 정수 $i$에서 $h^*_i(R) = h^*_{d-i}(R)$일 때이다.
:::

:::english
$d$ is a natural number and $\mathbb{R}^d$ carries the standard inner product $\langle \cdot, \cdot \rangle$. $P \subseteq \mathbb{R}^d$ is a lattice polytope with $0 \in \operatorname{Int} P$. Then $\dim P = d$. $L_P$ and $L_{P^\circ}$ are those of that entry, and $h^*_i(P)$ is that of the $h^*$-vector. We put $0P = \{0\}$.

$P^{\triangle}$ is the polar of $P$. Let $G_1, \dots, G_l$ be all the distinct facets of $P$, and let $a_i \in \mathbb{R}^d$ be the point paired with $G_i$ in (4) of the entry on the polar. That is, $P$ is the set of all $x$ with $\langle a_i, x \rangle \le 1$ for all $i$, and $G_i = \{x \in P : \langle a_i, x \rangle = 1\}$.

**Reflexive polytopes.** If $P^{\triangle}$ is a lattice polytope, $P$ is called a **reflexive polytope**. We use this word only for lattice polytopes with the origin in the interior.

The following hold.

1. (Hibi's theorem) The following are equivalent.
   - (a) $P$ is reflexive.
   - (b) $a_1, \dots, a_l$ are all lattice points.
   - (c) For all integers $n$ at least $0$, every lattice point of $\operatorname{Int}((n + 1)P)$ lies in $nP$.
   - (d) $L_{P^\circ}(n + 1) = L_P(n)$ for all integers $n$ at least $0$.
   - (e) $h^*_i(P) = h^*_{d-i}(P)$ for all integers $i$ with $0 \le i \le d$.
2. (The polar is also reflexive) If $P$ is reflexive, then so is $P^{\triangle}$.
3. (Interior lattice points) If $P$ is reflexive, then $0$ is the only lattice point of $\operatorname{Int} P$. If $d \le 2$, then conversely $P$ is reflexive when $0$ is the only lattice point of $\operatorname{Int} P$.
4. (A form not fixing the place of the origin) Let $R \subseteq \mathbb{R}^d$ be a lattice polytope with $\dim R = d$, and for $b \in \mathbb{Z}^d$ write $R - b = \{x - b : x \in R\}$. There is $b \in \mathbb{Z}^d$ such that $0 \in \operatorname{Int}(R - b)$ and $R - b$ is reflexive exactly when $h^*_i(R) = h^*_{d-i}(R)$ for all integers $i$ with $0 \le i \le d$.
:::

## 직관

격자 다포체 $P$를 $n$배로, 다시 $n + 1$배로 늘리면 패싯이 바깥으로 한 칸씩 밀려납니다. 두 다포체 사이의 띠에 격자점이 숨어 있을 수 있을까요? 패싯의 부등식을 $\langle a_i, x \rangle \le n$으로 적을 때 $a_i$가 정수 벡터이면, 격자점에서 왼쪽의 값은 정수입니다. $n$보다 크고 $n + 1$보다 작은 정수는 없으므로 띠의 안쪽은 비어 있습니다. $a_i$에 정수가 아닌 성분이 있으면 그 패싯이 향하는 쪽으로 멀리 가서 띠 안의 격자점을 찾을 수 있습니다.

그래서 반사 다포체는 격자점의 눈으로 볼 때 원점에서 한 겹씩 자라는 다포체입니다. $n + 1$배의 내부에 든 격자점의 수가 $n$배의 격자점의 수와 같다는 등식은 상호 법칙을 거쳐 h\*-벡터가 좌우 대칭이라는 말로 바뀝니다. 모양에 관한 조건 하나를 수의 열만 보고 알아낼 수 있다는 것이 이 정리의 내용입니다.

$a_1, \dots, a_l$은 $P^{\triangle}$의 꼭짓점입니다. 꼭짓점과 패싯이 역할을 바꾸므로 반사 다포체는 극쌍대와 둘씩 짝을 이룹니다. 짝이 자기 자신일 수도 있습니다. $[-1, 1]$이 그렇습니다.

## 증명

:::idea
(a)와 (b)는 $P^{\triangle}$의 꼭짓점이 $a_i$들이라는 것이다. (b)이면 $\langle a_i, x \rangle$가 정수이므로 (c)가 나온다. $nP$의 격자점은 언제나 $(n + 1)P$의 내부에 들므로 (c)와 (d)는 같은 말이고, (d)와 (e)는 상호 법칙의 (5)에서 $m = 1$인 경우이다. (c)에서 (b)를 얻을 때는 $a_1$이 격자점이 아니라고 하고, 패싯 $G_1$의 꼭짓점의 합 쪽으로 멀리 있는 격자점을 잡아 어긋나게 한다.
:::

:::hint
$\langle a_1, e_k \rangle$가 정수가 아니라고 합시다. $w$가 $G_1$의 꼭짓점의 합이면 $\langle a_1, w \rangle$는 정수이므로, $e_k + Mw$에서도 $\langle a_1, \cdot \rangle$의 값은 정수가 아닙니다.
:::

:::hint
$i \ne 1$이면 $\langle a_i, w \rangle < \langle a_1, w \rangle$입니다. $M$이 크면 $e_k + Mw$에서 가장 큰 것은 $\langle a_1, \cdot \rangle$입니다.
:::

:::proof
먼저 늘린 다포체를 부등식으로 적는다. $k$가 자연수이면 $kP$는 모든 $i$에서 $\langle a_i, x \rangle \le k$인 $x$ 전체의 집합이다. $0 \in P$에서 모든 부등식 $\langle a_i, 0 \rangle \le 1$이 등호가 아니므로 [[relative-interior-of-a-polytope|상대 내부]]의 (1)의 $I(P)$는 공집합이다. $\dim P = d$이므로 상대 내부의 (3)과 (1)에 의해 $\operatorname{Int} P = \operatorname{relint} P$는 모든 $i$에서 $\langle a_i, x \rangle < 1$인 $x$ 전체의 집합이다. 격자 다포체와 세는 함수의 (2)에 의해 $\dim(kP) = d$이고 $\operatorname{Int}(kP) = k \operatorname{Int} P$이므로, $\operatorname{Int}(kP)$는 모든 $i$에서 $\langle a_i, x \rangle < k$인 $x$ 전체의 집합이다. $x \in kP$이면 모든 $i$에서 $\langle a_i, x \rangle \le k < k + 1$이고, $0$은 $\operatorname{Int} P$에 든다. 따라서

(가) $0$ 이상인 모든 정수 $n$에서 $nP \subseteq \operatorname{Int}((n + 1)P)$이다.

**(1)의 증명.** *(a)와 (b).* 극쌍대의 (1)과 (4)의 (i)에 의해 $P^{\triangle}$은 다포체이고 $\operatorname{ext} P^{\triangle} = \{a_1, \dots, a_l\}$이다. 격자 다포체의 정의에 의해 (a)와 (b)는 같은 말이다.

*(b)이면 (c).* $x$가 $\operatorname{Int}((n + 1)P)$의 격자점이라 하자. 모든 $i$에서 $\langle a_i, x \rangle$는 $n + 1$보다 작은 정수이므로 $n$ 이하이다. $n \ge 1$이면 $x \in nP$이다. $n = 0$이면 모든 $i$에서 $\langle a_i, x \rangle \le 0$이므로 모든 자연수 $M$에서 $\langle a_i, Mx \rangle \le 0 \le 1$이고 $Mx \in P$이다. $P$는 유계이므로([[polytope|다포체]]의 (1)의 (i)) $x = 0 \in 0P$이다.

*(c)와 (d).* $n \ge 0$이라 하자. (가)에 의해 $nP$의 격자점 전체의 집합은 $\operatorname{Int}((n + 1)P)$의 격자점 전체의 집합에 포함된다. 두 집합은 유한집합이고 원소의 개수는 차례로 $L_P(n)$과 $L_{P^\circ}(n + 1)$이다($n = 0$이면 앞의 수는 $1 = L_P(0)$이다). 따라서 두 집합이 같은 것은 정확히 $L_{P^\circ}(n + 1) = L_P(n)$일 때이다.

*(d)와 (e).* $0$은 $\operatorname{Int} P = \operatorname{relint} P$의 격자점이므로 $L_{P^\circ}(1) \ge 1$이다. 따라서 [[ehrhart-macdonald-reciprocity|에르하르트–맥도널드 상호 법칙]]의 (4)의 $m$은 $1$이고, (5)의 $s$는 $d + 1 - 1 = d$이다. 그 (5)의 (b)와 (a)가 이 항목의 (d)와 (e)이므로 둘은 같은 말이다.

*(c)이면 (b).* 격자점이 아닌 $a_i$가 있다고 하자. 번호를 바꾸어 $a_1$이 그것이라 하면, $\langle a_1, e_k \rangle$가 정수가 아닌 $k \in \{1, \dots, d\}$가 있다. $e_k$는 $k$번째 좌표만 $1$이고 나머지가 $0$인 점이다. $c = \langle a_1, e_k \rangle$로 둔다. 다포체의 면의 (1)의 (ii)에 의해 $G_1 = \operatorname{conv}(\operatorname{ext} G_1)$이고 $\operatorname{ext} G_1 \subseteq \operatorname{ext} P \subseteq \mathbb{Z}^d$이다($\operatorname{ext}$는 [[extreme-point|극점]] 전체의 집합이다). $q = |\operatorname{ext} G_1|$은 자연수이다. $w$를 $\operatorname{ext} G_1$의 점을 모두 더한 것이라 하면 $w \in \mathbb{Z}^d$이고, $v \in G_1$이면 $\langle a_1, v \rangle = 1$이므로 $\langle a_1, w \rangle = q$이다.

$i \ne 1$이면 $\langle a_i, w \rangle < q$이다. 실제로 $v \in \operatorname{ext} G_1$이면 $v \in P$이므로 $\langle a_i, v \rangle \le 1$이고, 더하면 $\langle a_i, w \rangle \le q$이다. 등호이면 모든 $v \in \operatorname{ext} G_1$에서 $\langle a_i, v \rangle = 1$이고, 볼록 결합을 하면 모든 $x \in G_1$에서 $\langle a_i, x \rangle = 1$이다. 그러면 극쌍대의 (4)의 (ii)에 의해 $a_i = a_1$이고, 이것은 $a_1, \dots, a_l$이 서로 다르다는 것과 어긋난다.

자연수 $M$에 대하여 $x_M = e_k + Mw \in \mathbb{Z}^d$로 두면 $\langle a_1, x_M \rangle = c + Mq$이고, $i \ne 1$이면
$$
\begin{aligned}
&\langle a_1, x_M \rangle - \langle a_i, x_M \rangle \\
&\quad = c - \langle a_i, e_k \rangle + M\bigl(q - \langle a_i, w \rangle\bigr)
\end{aligned}
$$
이다. $q > 0$이고 $q - \langle a_i, w \rangle > 0$이며 $i$는 유한 개이므로, [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $c + Mq > 0$이고 $i \ne 1$인 모든 $i$에서 위의 차가 양수인 자연수 $M$이 있다. 하나 잡는다. $\theta = c + Mq$는 정수가 아닌 양수이다. $n$을 $\theta$ 이하인 가장 큰 정수라 하면(아르키메데스 성질의 (4)) $n \ge 0$이고 $n < \theta < n + 1$이다. 모든 $i$에서 $\langle a_i, x_M \rangle \le \theta < n + 1$이므로 $x_M \in \operatorname{Int}((n + 1)P)$이다. 한편 $\langle a_1, x_M \rangle = \theta > n$이므로 $x_M \notin nP$이다($n = 0$일 때는 $\langle a_1, 0 \rangle = 0$이므로 $x_M \ne 0$이다). 이것은 (c)와 어긋난다. 따라서 (c)이면 모든 $a_i$가 격자점이다.

이로써 (a)와 (b), (b)와 (c), (c)와 (d), (d)와 (e)가 각각 같은 말이다.

**(2)의 증명.** $P^{\triangle}$은 격자 다포체이고 극쌍대의 (1)에 의해 $0 \in \operatorname{Int} P^{\triangle}$이다. 극쌍대의 (2)에 의해 그 극쌍대는 $P$이고, $P$는 격자 다포체이다.

**(3)의 증명.** 앞 문장은 (1)의 (c)에서 $n = 0$인 경우이다. $d \le 2$이고 $\operatorname{Int} P$의 격자점이 $0$뿐이라 하자. 그러면 $L_{P^\circ}(1) = 1$이고, 상호 법칙의 (3)에 의해 $h^*_d(P) = 1 = h^*_0(P)$이다. $d = 1$이면 (1)의 (e)의 등식은 이것뿐이고, $d = 2$이면 남은 $i = 1$의 등식은 $h^*_1(P) = h^*_1(P)$이다. 따라서 (1)에 의해 $P$는 반사 다포체이다.

**(4)의 증명.** $b \in \mathbb{Z}^d$이면 $R - b$는 격자 다포체이고, h\*-벡터의 (4)에 의해 $h^*(R - b) = h^*(R)$이다. 그런 $b$가 있으면 $R - b$에 (1)을 써서 등식을 얻는다. 거꾸로 등식이 성립한다고 하자. 상호 법칙의 (3)과 $h^*_0(R) = 1$([[ehrhart-theorem|에르하르트의 정리]]의 (2))에 의해 $L_{R^\circ}(1) = h^*_d(R) = 1$이다. $\dim R = d$이므로 $\operatorname{relint} R = \operatorname{Int} R$이고, $\operatorname{Int} R$에 격자점 $b$가 하나 있다. $0 \in \operatorname{Int}(R - b)$이고 $R - b$의 h\*-벡터가 대칭이므로 (1)에 의해 $R - b$는 반사 다포체이다.
:::

## 예시와 반례

:::example[교차다포체와 정육면체]
$P = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$는 $|x_1| + \cdots + |x_d| \le 1$인 점 전체의 집합입니다([[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (3)). 극쌍대의 (1)에 의해 $P^{\triangle}$은 모든 $k$에서 $-1 \le y_k \le 1$인 점 전체의 집합이고, 그 꼭짓점은 좌표가 모두 $1$이거나 $-1$인 $2^d$개의 격자점입니다. 따라서 $P$는 반사 다포체이고 (2)에 의해 $[-1, 1]^d$도 반사 다포체입니다. [[ehrhart-examples|에르하르트 다항식의 예]]의 (3)에서 $h^*_i(P) = C(d, i)$이고, 이 수들은 좌우 대칭입니다.
:::

:::example[짝을 이루는 두 삼각형]
$P = \operatorname{conv}\{(1, 0), (0, 1), (-1, -1)\}$의 세 변은 $\langle a_i, x \rangle = 1$로 적으면 $a_i$가 $(1, 1)$, $(1, -2)$, $(-2, 1)$입니다. 모두 격자점이므로 $P$는 반사 다포체이고, $P^{\triangle}$은 이 세 점을 꼭짓점으로 하는 삼각형입니다. 두 삼각형의 안쪽 격자점은 원점 하나뿐이고 변 위의 격자점은 차례로 $3$개, $9$개입니다. 따라서 h\*-벡터는 $(1, 1, 1)$과 $(1, 7, 1)$로 다르지만 둘 다 대칭입니다.
:::

:::counterexample[안쪽 격자점이 하나인데 반사가 아닌 사면체]
$P = \operatorname{conv}\{e_1, e_2, e_3, (-1, -1, -2)\} \subseteq \mathbb{R}^3$의 안쪽 격자점은 원점 하나입니다. 그러나 $e_1$, $e_2$, $(-1, -1, -2)$를 지나는 패싯에서 $a_i = (1, 1, -\tfrac{3}{2})$이므로 $P$는 반사 다포체가 아닙니다. h\*-벡터는 $(1, 1, 2, 1)$이고 대칭이 아닙니다. $(0, 0, -1)$에서 $\langle a_i, x \rangle$의 값은 $\tfrac{3}{2}$이고, 이 점은 $2P$의 안쪽에 있지만 $P$에는 들지 않습니다. (3)의 둘째 문장에서 $d \le 2$를 뺄 수 없습니다.
:::

:::counterexample[반사 다포체를 늘린 것]
$[-1, 1]$은 반사 다포체이지만 두 배로 늘린 $[-2, 2]$는 아닙니다. 안쪽에 격자점이 $-1$, $0$, $1$의 세 개 있고 $a_i$는 $\tfrac{1}{2}$과 $-\tfrac{1}{2}$입니다. h\*-벡터는 $(1, 3)$입니다.
:::

## 확인 질문

:::check[일차원의 반사 다포체]
$\mathbb{R}$의 반사 다포체를 모두 찾아보세요.

---

원점이 내부에 있는 격자 다포체는 자연수 $p$, $q$로 $[-p, q]$입니다. $a_i$는 $\tfrac{1}{q}$과 $-\tfrac{1}{p}$이고 둘 다 정수인 것은 $p = q = 1$일 때입니다. 따라서 $[-1, 1]$ 하나뿐입니다. (3)으로 보아도 안쪽 격자점이 $0$뿐인 것은 $[-1, 1]$입니다.
:::

:::check[삼차원의 h*-벡터]
$P \subseteq \mathbb{R}^3$이 격자점이 $9$개인 반사 다포체일 때 $h^*(P)$와 부피를 구해 보세요.

---

h\*-벡터의 (1)에 의해 $h^*_1(P) = 9 - 4 = 5$이고, 대칭이므로 $h^*(P) = (1, 5, 5, 1)$입니다. 에르하르트 다항식의 최고차계수는 이 수들의 합을 $3!$로 나눈 $\tfrac{12}{6} = 2$이고, $\dim P = 3$이므로 이것이 부피입니다. 평면 $x_3 = 0$에 놓인 안쪽 격자점이 하나이고 변 위의 격자점이 여섯 개인 육각형 $\operatorname{conv}\{(1, 0), (0, 1), (-1, 1), (-1, 0), (0, -1), (1, -1)\}$과 두 점 $(0, 0, 1)$, $(0, 0, -1)$의 볼록 껍질이 이런 다포체입니다.
:::
