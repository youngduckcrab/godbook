---
title: 에르하르트–맥도널드 상호 법칙
title_en: Ehrhart–Macdonald Reciprocity
aliases: [에르하르트 상호 법칙, 상대 내부의 격자점, 내부의 에르하르트 다항식, Ehrhart reciprocity, Ehrhart-Macdonald reciprocity, interior Ehrhart polynomial]
kind: theorem
field: convex-geometry
msc: ["52B20", "05A15"]
level: undergrad
summary: "격자 다포체의 에르하르트 다항식에 음의 정수를 넣으면, 부호를 빼고 상대 내부의 격자점의 수가 나온다. h*-벡터의 마지막 수는 상대 내부의 격자점의 수이고, h*-벡터의 끝에 붙은 0 의 개수는 몇 배로 늘려야 상대 내부에 격자점이 처음 생기는지를 알려 준다. h*-벡터가 좌우 대칭인 것과, 늘린 다포체의 격자점의 수와 그보다 일정한 만큼 더 늘린 다포체의 상대 내부의 격자점의 수가 늘 같은 것은 같은 말이다."
requires: [direction-space-of-a-convex-set, polytope, extreme-point, relative-interior-of-a-polytope, faces-by-active-inequalities, face-of-a-polytope, disjoint-union-count, binomial-coefficient, polynomial-function, coefficients-of-polynomial-function, sum-over-a-finite-set, regular-triangulation-of-a-polytope, half-open-decomposition, lattice-points-of-a-half-open-cone, lattice-polytope-and-counting-function, ehrhart-theorem, h-star-vector, ehrhart-examples]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Theorem 5.4.1 의 2, p.88; 그 증명 개요, p.89–90"
    checked: original
    note: "출처는 두 다항식의 등식으로 상호 법칙을 적는다. 단체에서는 모두 0 이상 1 미만인 계수의 평행육면체와 모두 0 초과 1 이하인 계수의 평행육면체를 견주고 유리함수의 등식을 쓰며, 일반의 다포체는 단체 분할의 면들에 걸친 뫼비우스 반전으로 얻는다. 이 항목은 상대 내부의 반열린 분해를 써서 모든 단체를 한꺼번에 다루고, 뫼비우스 반전과 유리함수를 쓰지 않는다. 평행육면체를 생성원의 합에서 빼어 맞바꾸는 것은 같은 발상이다."
  - ref: beck-sottile-irrational-proofs
    loc: "1 절 Corollary 4, p.3; 2 절의 증명과 Lemma 5, p.3–5"
    checked: original
    note: "출처의 Corollary 4 는 꼭짓점이 유리점인 다포체의 상호 법칙이고, 뿔의 상호 법칙에서 끌어낸다. 그 증명은 뿔을 조금 옮겨 격자점이 벽에 놓이지 않게 한다. 이 항목은 꼭짓점이 격자점인 경우만 다룬다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "2.2 절, p.6; 3.3 절 각주 5, p.18; Theorem 4.10 의 증명, p.23"
    checked: original
    note: "출처는 2.2 절에서 h*-벡터의 마지막 수가 상대 내부의 격자점의 수라는 것과 h_1 이 h_d 이상이라는 것을 다른 책을 가리켜 적고, p.23 에서 상대 내부에 격자점이 처음 생기는 배수와 h*-벡터의 끝에 있는 0 의 관계를 알려진 사실로 적는다. (3)과 (4)는 이것들을 증명한 것이다. 예시 '안쪽의 격자점이 늦게 나타나는 사면체' 에서 r = 2 인 경우는 각주 5 의 리브의 사면체와 같은 h*-벡터를 갖고, 출처는 이것이 Gorenstein 이지만 반사 다포체의 것은 아니라고 적는다."
  - ref: braun-unimodality-ehrhart
    loc: "2.1 절 Theorem 2 와 2.2 절 Example 2, p.5; 2.2 절 Example 4, p.6"
    checked: original
    note: "출처의 Theorem 2 는 h*-벡터가 0 이 아닌 마지막 수까지 좌우 대칭인 것이, 어떤 자연수 배가 정수만큼의 평행이동을 빼고 반사 다포체인 것과 같은 말이라는 Stanley 의 정리이다. (5)는 같은 조건을 격자점의 개수의 등식으로 쓴 것이고, 다포체의 모양에 관한 말은 하지 않는다. '정육면체' 예의 h*-벡터가 대칭이라는 것은 출처의 2.2 절 Example 4, p.6 에도 있다. 예시 '안에 격자점이 하나 있는 삼각형의 상호 법칙' 의 삼각형은 Example 2 의 단체에서 차원이 2 인 것을 (1, 1) 만큼 옮긴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 [[lattice-polytope-and-counting-function|격자 다포체]]이며 $d = \dim P$는 [[direction-space-of-a-convex-set|차원]]이다. $d < N$이어도 되고 $d = 0$이어도 된다. $L_P$는 $P$의 격자점을 세는 함수이고, 자연수 $n$에서 $L_{P^\circ}(n)$은 $nP$의 [[relative-interior-of-a-polytope|상대 내부]]의 격자점의 수이다. $h^*_0(P), \dots, h^*_d(P)$와 에르하르트 다항식 $\operatorname{ehr}_P$는 [[ehrhart-theorem|에르하르트의 정리]]의 것이고, $C(n, k)$는 [[binomial-coefficient|이항계수]]이다. $n \ge 1$이고 $i \ge 0$이면 $n + i - 1 \ge 0$이므로 $C(n + i - 1, d)$가 정해진다. 다음이 성립한다.

1. (상대 내부의 격자점) 모든 자연수 $n$에서
   $$
   L_{P^\circ}(n) = \sum_{i=0}^{d} h^*_i(P)\,C(n + i - 1,\ d)
   $$
   이다.
2. (**에르하르트–맥도널드 상호 법칙**) 모든 자연수 $n$에서
   $$
   L_{P^\circ}(n) = (-1)^d \operatorname{ehr}_P(-n)
   $$
   이다. 또 모든 자연수 $n$에서 $g(n) = L_{P^\circ}(n)$인 [[polynomial-function|다항함수]] $g : \mathbb{R} \to \mathbb{R}$는 $g(x) = (-1)^d \operatorname{ehr}_P(-x)$인 것 하나뿐이다. $g$의 [[coefficients-of-polynomial-function|차수]]는 $d$이고 최고차계수는 $\operatorname{ehr}_P$의 최고차계수와 같으며 상수항은 $(-1)^d$이다.
3. (h\*-벡터의 마지막 수) $h^*_d(P) = L_{P^\circ}(1)$이다. $d \ge 1$이면 $h^*_d(P) \le h^*_1(P)$이다.
4. (상대 내부에 격자점이 처음 생기는 배수) $L_{P^\circ}(n) \ge 1$인 자연수 $n$이 있다. 그 가운데 가장 작은 것을 $m$이라 하면 $1 \le m \le d + 1$이고, $n \ge m$인 모든 정수 $n$에서 $L_{P^\circ}(n) \ge 1$이다. 또
   $$
   h^*_{d+1-m}(P) = L_{P^\circ}(m)
   $$
   이고, $d + 1 - m < i \le d$이면 $h^*_i(P) = 0$이다. 곧 $d + 1 - m$은 $h^*_i(P) \ne 0$인 가장 큰 $i$이고, h\*-벡터의 끝에 이어지는 $0$은 정확히 $m - 1$개이다. $n$이 자연수일 때 $\operatorname{ehr}_P(-n) = 0$인 것은 정확히 $n < m$일 때이다.
5. (대칭인 h\*-벡터) $m$은 (4)의 것이고 $s = d + 1 - m$이라 하자. 다음 셋은 서로 같은 말이다.
   - (a) $0 \le i \le s$인 모든 정수 $i$에서 $h^*_i(P) = h^*_{s-i}(P)$이다.
   - (b) $0$ 이상인 모든 정수 $n$에서 $L_{P^\circ}(n + m) = L_P(n)$이다.
   - (c) $0$ 이상인 모든 정수 $n$에서 $\operatorname{ehr}_P(-n - m) = (-1)^d \operatorname{ehr}_P(n)$이다.
:::

:::english
$N$ is a natural number, $P \subseteq \mathbb{R}^N$ is a lattice polytope and $d = \dim P$ is its dimension. $d < N$ and $d = 0$ are allowed. $L_P$ is the lattice point counting function of $P$, and for a natural number $n$, $L_{P^\circ}(n)$ is the number of lattice points of the relative interior of $nP$. $h^*_0(P), \dots, h^*_d(P)$ and the Ehrhart polynomial $\operatorname{ehr}_P$ are those of Ehrhart's theorem, and $C(n, k)$ is the binomial coefficient. If $n \ge 1$ and $i \ge 0$, then $n + i - 1 \ge 0$, so $C(n + i - 1, d)$ is defined. The following hold.

1. (Lattice points of the relative interior) For all natural numbers $n$
   $$
   L_{P^\circ}(n) = \sum_{i=0}^{d} h^*_i(P)\,C(n + i - 1,\ d).
   $$
2. (**Ehrhart–Macdonald reciprocity**) For all natural numbers $n$
   $$
   L_{P^\circ}(n) = (-1)^d \operatorname{ehr}_P(-n).
   $$
   Moreover, the only polynomial function $g : \mathbb{R} \to \mathbb{R}$ with $g(n) = L_{P^\circ}(n)$ for all natural numbers $n$ is the one with $g(x) = (-1)^d \operatorname{ehr}_P(-x)$. The degree of $g$ is $d$, its leading coefficient equals that of $\operatorname{ehr}_P$, and its constant term is $(-1)^d$.
3. (The last entry of the $h^*$-vector) $h^*_d(P) = L_{P^\circ}(1)$. If $d \ge 1$, then $h^*_d(P) \le h^*_1(P)$.
4. (The first dilation with a lattice point in the relative interior) There is a natural number $n$ with $L_{P^\circ}(n) \ge 1$. If $m$ is the smallest one, then $1 \le m \le d + 1$, and $L_{P^\circ}(n) \ge 1$ for all integers $n$ with $n \ge m$. Moreover
   $$
   h^*_{d+1-m}(P) = L_{P^\circ}(m),
   $$
   and $h^*_i(P) = 0$ if $d + 1 - m < i \le d$. That is, $d + 1 - m$ is the largest $i$ with $h^*_i(P) \ne 0$, and the $h^*$-vector ends with exactly $m - 1$ consecutive zeros. For a natural number $n$, $\operatorname{ehr}_P(-n) = 0$ exactly when $n < m$.
5. (Symmetric $h^*$-vectors) Let $m$ be as in (4) and put $s = d + 1 - m$. The following three are equivalent.
   - (a) $h^*_i(P) = h^*_{s-i}(P)$ for all integers $i$ with $0 \le i \le s$.
   - (b) $L_{P^\circ}(n + m) = L_P(n)$ for all integers $n$ at least $0$.
   - (c) $\operatorname{ehr}_P(-n - m) = (-1)^d \operatorname{ehr}_P(n)$ for all integers $n$ at least $0$.
:::

## 직관

에르하르트 다항식은 $0$ 이상인 정수에서 격자점의 수가 되도록 만든 식입니다. 음의 정수를 넣는 것은 식으로는 되지만 다포체를 $-3$배로 늘린다는 말은 정하지 않았으므로, 그 값이 무엇을 세는지는 식만 보아서는 알 수 없습니다. 이 정리는 $-3$을 넣은 값이 부호를 빼면 $3P$의 안쪽 격자점의 수라고 말합니다.

선분 $[0, 1]$을 보면 $n$배로 늘린 선분의 격자점은 $n + 1$개이고 끝점을 뺀 안쪽의 격자점은 $n - 1$개입니다. $n + 1$에 $-n$을 넣으면 $-(n - 1)$입니다. 정사각형에서는 $(n + 1)^2$이 $(n - 1)^2$이 됩니다. $d$차원 정육면체에서는 방향마다 부호가 한 번씩 바뀌어 $(-1)^d$이 붙습니다.

일반의 다포체에서 까닭은 반열린 평행육면체를 반 바퀴 돌리는 데 있습니다. 다포체를 나눈 조각과 그 안쪽을 나눈 조각은 갖는 패싯과 내주는 패싯이 맞바뀐 짝입니다. 짝이 되는 평행육면체의 격자점은 $z$를 $w - z$로 보내는 함수로 일대일로 대응하고, 이때 높이 $i$는 $d + 1 - i$가 됩니다. 그래서 다포체에서 높이 $i$에서 출발하던 것이 안쪽에서는 높이 $d + 1 - i$에서 출발합니다. h\*-벡터를 거꾸로 읽는 셈입니다.

(4)는 이 말을 그대로 옮긴 것입니다. h\*-벡터를 뒤에서부터 읽을 때 처음 나오는 $0$이 아닌 수가, 늘린 다포체들의 안쪽에 처음 생기는 격자점의 수입니다. 마지막 수가 양수이면 $P$의 안쪽에 이미 격자점이 있습니다.

(2)의 다항함수 $g$에 $0$을 넣으면 $(-1)^d$입니다. $L_{P^\circ}(0)$을 정하지 않은 것과 어긋나지 않습니다. $d$가 홀수이면 이 값은 음수여서 무엇의 개수도 아닙니다.

## 증명

:::idea
높이가 $n$인 격자점의 수로 $L_{P^\circ}(n)$을 읽고, 상대 내부 위의 뿔을 $C'_A$들로 나눈다. $C'_A$는 $A$의 뿔에서 열린 쪽과 닫힌 쪽을 맞바꾼 반열린 단체 뿔이므로 에르하르트의 정리의 (1)로 셀 수 있다. 쓰이는 평행육면체의 격자점은 원래 평행육면체의 격자점을 $w$에서 뺀 것이다. 이렇게 얻은 합이 에르하르트의 정리의 (5)의 합과 같다.
:::

:::hint
$w$의 높이는 $d + 1$입니다. $z$의 높이가 $i$이면 $w - z$에서 출발해 높이 $n$까지 가는 데 생성원을 $n - (d + 1 - i)$번 더해야 합니다.
:::

:::hint
(4)에서는 $C(n + i - 1, d) = 0$인 것이 정확히 $n + i \le d$일 때라는 것을 씁니다.
:::

:::hint
(5)에서는 (1)의 $n$ 자리에 $n + m$을 넣고 합의 순서를 뒤집은 다음, 에르하르트의 정리의 (2)의 유일성을 씁니다.
:::

:::proof
$h^*_i(P)$를 줄여서 $h_i$로 쓴다.

**(1)의 증명.** [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (1)의 (ii)와 [[half-open-decomposition|반열린 분해]]의 (1)에 의해 $P$의 구별하는 무게 $\omega$와 기준점 $q$가 있다. 하나씩 잡고 $\mathcal{K}^{(d)}$, $I_A$, $C'_A$를 반열린 분해의 것이라 하자. $A \in \mathcal{K}^{(d)}$라 하고 $A = \{v_0, \dots, v_d\}$로 번호를 붙여 $w_j = (v_j, 1)$로 둔다. $\operatorname{ext} P$를 [[extreme-point|극점]] 전체의 집합이라 하면 $A \subseteq \operatorname{ext} P$이고(무게로 만드는 단체 분할의 (2)) $P$가 격자 다포체이므로 $w_j \in \mathbb{Z}^{N+1}$이며, 반열린 분해의 (6)에 의해 $w_0, \dots, w_d$는 일차독립이다. $D = \{0, \dots, d\}$, $I = \{j \in D : v_j \in I_A\}$, $w = \sum_{j \in D} w_j$로 두고, $K_J$와 $\Pi_J$($J \subseteq D$)를 이 $w_j$들이 정하는 [[lattice-points-of-a-half-open-cone|반열린 단체 뿔]]과 반열린 평행육면체라 하자.

$C'_A$는 모든 $j \in D$에서 $\lambda_j \ge 0$이고 $v_j \in A - I_A$, 곧 $j \in D - I$이면 $\lambda_j > 0$인 $\sum_j \lambda_j w_j$ 전체이다. 이것은 $K_{D-I}$의 정의이므로 $C'_A = K_{D-I}$이다.

$h : \mathbb{R}^{N+1} \to \mathbb{R}$를 마지막 좌표를 주는 선형사상이라 하자. $h(w_j) = 1$이고 $h$의 값이 높이이다. $n$이 자연수라 하자. 에르하르트의 정리의 (1)을 $c = 1$, $e = d$로 $K_{D-I}$에 쓰면, $C'_A$에서 높이가 $n$인 격자점의 수는 $h(z') \le n$인 $z' \in \Pi_{D-I} \cap \mathbb{Z}^{N+1}$ 전체에 걸친 $C(n - h(z') + d,\ d)$의 합이다.

반열린 단체 뿔의 격자점의 (3)에 의해 $z$를 $w - z$로 보내는 함수는 $\Pi_I \cap \mathbb{Z}^{N+1}$에서 $\Pi_{D-I} \cap \mathbb{Z}^{N+1}$으로의 전단사이고, 그 항목의 (5)에 의해 $h(w - z) = d + 1 - h(z)$이다. 따라서 $z' = w - z$로 바꾸어 쓰면 앞의 수는 $n + h(z) - 1 \ge d$인 $z \in \Pi_I \cap \mathbb{Z}^{N+1}$ 전체에 걸친 $C(n + h(z) - 1,\ d)$의 합이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)). 에르하르트의 정리의 (3)의 $\Pi_A$가 바로 이 $\Pi_I$이므로, $z \in \Pi_I \cap \mathbb{Z}^{N+1}$이면 $h(z)$는 $0$ 이상 $d$ 이하인 정수이다. $n + h(z) - 1 < d$이면 $0 \le n + h(z) - 1 < d$이므로 $C(n + h(z) - 1, d) = 0$이다(이항계수의 2). 그러므로 $C'_A$에서 높이가 $n$인 격자점의 수는
$$
\sum_{z \in \Pi_I \cap \mathbb{Z}^{N+1}} C(n + h(z) - 1,\ d)
$$
이다.

격자 다포체와 세는 함수의 (4)의 (ii)에 의해 $L_{P^\circ}(n)$은 $t > 0$이고 $x \in \operatorname{relint} P$인 $(tx, t)$ 전체의 집합에서 높이가 $n$인 격자점의 수이다. 반열린 분해의 (6)의 (iii)에 의해 이 집합은 $C'_A$들의 서로소인 합집합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1을 되풀이해 쓰고 높이가 같은 $z$끼리 모으면(유한집합 위의 합의 (6)과 (4)의 (iv)), $L_{P^\circ}(n)$은 $0 \le i \le d$에 걸쳐, 모든 $A$의 $\Pi_A \cap \mathbb{Z}^{N+1}$에서 높이가 $i$인 점의 수를 더한 것에 $C(n + i - 1, d)$를 곱해 더한 것이다. 에르하르트의 정리의 (3)에 의해 앞의 수는 $h_i$이다.

**(2)의 증명.** 첫 식은 (1)과 에르하르트의 정리의 (5)에서 나온다. 에르하르트의 정리의 (4)에 의해 $\operatorname{ehr}_P$의 차수는 $d$이므로 $\operatorname{ehr}_P(x) = \sum_{k=0}^{d} c_k x^k$인 실수 $c_0, \dots, c_d$가 있고 $c_d \ne 0$, $c_0 = 1$이다. $(-x)^k = (-1)^k x^k$이므로
$$
(-1)^d \operatorname{ehr}_P(-x) = \sum_{k=0}^{d} (-1)^{d+k} c_k x^k
$$
이다. 이 함수를 $g$라 하면 $g$는 다항함수이고, $x^d$의 계수는 $(-1)^{2d}c_d = c_d \ne 0$이며 상수항은 $(-1)^d c_0 = (-1)^d$이다. 모든 자연수에서 값이 $L_{P^\circ}$와 같은 다항함수가 둘이면 두 함수는 서로 다른 실수 $1, 2, 3, \dots$에서 값이 모두 같으므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (ii)에 의해 같다.

**(3)의 증명.** (1)에 $n = 1$을 넣으면 $i < d$일 때 $C(i, d) = 0$이고 $C(d, d) = 1$이므로 $L_{P^\circ}(1) = h_d$이다. $d \ge 1$이라 하자. $v \in \operatorname{ext} P$이면 [[faces-by-active-inequalities|등호로 정하는 면]]의 (5)에 의해 $\{v\}$는 $P$의 면이고, 차원이 $0 < d$이므로 [[face-of-a-polytope|진면]]이다. 따라서 $v \notin \operatorname{relint} P$이다. $\operatorname{ext} P \subseteq \mathbb{Z}^N$이고 $|\operatorname{ext} P| \ge d + 1$이므로([[polytope|다포체]]의 (3)의 (ii)) $L_P(1) \ge L_{P^\circ}(1) + d + 1$이다. [[h-star-vector|h*-벡터]]의 (1)에 의해 $h_1 = L_P(1) - d - 1 \ge L_{P^\circ}(1) = h_d$이다.

**(4)의 증명.** $h_0 = 1$이므로 $h_i \ne 0$인 $i$가 있다. 그 가운데 가장 큰 것을 $s$라 하고 $m' = d + 1 - s$로 두면 $1 \le m' \le d + 1$이다. $n$이 자연수이고 $0 \le i \le d$일 때, 이항계수의 2에 의해 $C(n + i - 1, d)$는 $n + i - 1 < d$이면 $0$이고 $n + i - 1 \ge d$이면 자연수이다. (1)에서 $i > s$인 항은 $h_i = 0$이므로 없다.

$n < m'$이면 $i \le s$인 모든 $i$에서 $n + i - 1 \le n + s - 1 < d$이므로 $L_{P^\circ}(n) = 0$이다. $n = m'$이면 $i < s$에서 $m' + i - 1 < d$이고 $m' + s - 1 = d$이므로 $L_{P^\circ}(m') = h_s\,C(d, d) = h_s$이다. $n \ge m'$이면 $n + s - 1 \ge d$이므로 $i = s$인 항이 $h_s\,C(n + s - 1, d) \ge 1$이고 나머지 항은 $0$ 이상이다. 따라서 $L_{P^\circ}(n) \ge 1$이다. 그러므로 $L_{P^\circ}(n) \ge 1$인 가장 작은 자연수 $m$은 $m'$이고, $s = d + 1 - m$이다. h\*-벡터에서 $s$보다 뒤에 있는 자리는 $d - s = m - 1$개이다. 마지막 문장은 (2)에 의해 $\operatorname{ehr}_P(-n) = 0$인 것이 정확히 $L_{P^\circ}(n) = 0$일 때라는 데서 나온다.

**(5)의 증명.** (4)에 의해 $i > s$이면 $h_i = 0$이고, $m = d + 1 - s$이다. $n \ge 0$인 정수 $n$에서 (1)에 의해
$$
\begin{aligned}
&L_{P^\circ}(n + m) \\
&\quad = \sum_{i=0}^{s} h_i\,C(n + m + i - 1,\ d) \\
&\quad = \sum_{i=0}^{s} h_i\,C(n + d - (s - i),\ d) \\
&\quad = \sum_{j=0}^{s} h_{s-j}\,C(n + d - j,\ d)
\end{aligned}
$$
이다. $0 \le j \le s$이면 $h'_j = h_{s-j}$, $s < j \le d$이면 $h'_j = 0$으로 두자. 그러면 $L_{P^\circ}(n + m) = \sum_{j=0}^{d} h'_j\,C(n + d - j, d)$이다.

(a)이면 모든 $j$에서 $h'_j = h_j$이므로 에르하르트의 정리의 (2)에 의해 이 수는 $L_P(n)$이고, (b)가 성립한다. (b)이면 $h'_0, \dots, h'_d$가 에르하르트의 정리의 (2)의 식을 만족하므로 그 유일성에 의해 모든 $j$에서 $h'_j = h_j$이고, (a)가 성립한다. $n \ge 0$이면 $n + m$은 자연수이므로 (2)에 의해 $\operatorname{ehr}_P(-n - m) = (-1)^d L_{P^\circ}(n + m)$이고, $\operatorname{ehr}_P(n) = L_P(n)$이다. 따라서 (b)와 (c)는 같은 말이다.
:::

## 예시와 반례

:::example[안에 격자점이 하나 있는 삼각형의 상호 법칙]
$P = \operatorname{conv}\{(0, 0), (1, 2), (2, 1)\}$은 단체입니다. h\*-벡터의 (5)의 $\Pi$의 격자점은 원점, 계수가 모두 $\tfrac{1}{3}$인 $(1, 1, 1)$, 계수가 모두 $\tfrac{2}{3}$인 $(2, 2, 2)$이므로 $h^*(P) = (1, 1, 1)$입니다. 에르하르트의 정리의 (2)에서 $\operatorname{ehr}_P(x) = \tfrac{3}{2}x^2 + \tfrac{3}{2}x + 1$이고, (2)에 의해
$$
L_{P^\circ}(n) = \frac{3}{2}n^2 - \frac{3}{2}n + 1
$$
입니다. $n = 1, 2, 3$에서 $1$, $4$, $10$입니다. $m = 1$이고 h\*-벡터가 대칭이므로 (5)에 의해 $L_{P^\circ}(n + 1) = L_P(n)$입니다. 실제로 $L_P(0) = 1$, $L_P(1) = 4$, $L_P(2) = 10$입니다.
:::

:::example[정육면체]
$P = [0, 1]^d$이면 [[ehrhart-examples|에르하르트 다항식의 예]]의 (1)에 의해 $L_P(n) = (n + 1)^d$이고 $L_{P^\circ}(n) = (n - 1)^d$입니다. $(-1)^d(-n + 1)^d = (n - 1)^d$이므로 (2)를 바로 볼 수 있습니다. 안쪽에 격자점이 처음 생기는 것은 $m = 2$일 때이고 그때 하나뿐이므로, (4)에 의해 $h^*_d(P) = 0$이고 $h^*_{d-1}(P) = 1$입니다. $L_{P^\circ}(n + 2) = (n + 1)^d = L_P(n)$이므로 (5)에 의해 h\*-벡터는 $h^*_0, \dots, h^*_{d-1}$에서 좌우 대칭입니다. $d = 3$이면 $(1, 4, 1, 0)$입니다.
:::

:::example[안쪽의 격자점이 늦게 나타나는 사면체]
$r \ge 2$이고 $R_r$이 리브의 사면체이면 에르하르트 다항식의 예의 (4)에 의해 $h^*(R_r) = (1, 0, r - 1, 0)$입니다. 끝에 $0$이 하나이므로 (4)에서 $m = 2$입니다. $R_r$의 안쪽에는 격자점이 없지만 $2R_r$의 안쪽에는 $r - 1$개가 있습니다. $r = 2$이면 $(1, 0, 1, 0)$은 (5)의 (a)를 만족하고, $r \ge 3$이면 $1 \ne r - 1$이므로 만족하지 않습니다.
:::

:::counterexample[상대 내부 대신 내부]
$P = \operatorname{conv}\{(0, 0), (1, 1)\} \subseteq \mathbb{R}^2$이면 $L_P(n) = n + 1$이고 (2)의 오른쪽은 $n - 1$입니다. 이것은 양 끝점을 뺀 선분의 격자점의 수입니다. $\mathbb{R}^2$에서의 내부는 $nP$마다 공집합이므로, 내부의 격자점을 세면 $0$이 되어 $n \ge 2$에서 어긋납니다. $d < N$이면 상대 내부로 세어야 합니다.
:::

:::counterexample[꼭짓점 하나에서 만나는 두 삼각형]
$X$를 $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$과 $\operatorname{conv}\{(0, 0), (-1, 0), (0, -1)\}$의 합집합이라 합시다. $X$는 볼록이 아닙니다. 자연수 $n$에서 $nX$의 격자점은 $2\,C(n + 2, 2) - 1 = n^2 + 3n + 1$개입니다. 이 다항식에 $-n$을 넣으면 $n^2 - 3n + 1$이고 $n = 1$에서 $-1$이므로 무엇의 개수도 아닙니다. 두 삼각형의 안쪽에 있는 격자점은 $2\,C(n - 1, 2) = n^2 - 3n + 2$개입니다. 삼각형 하나의 두 수는 에르하르트 다항식의 예의 (2)입니다. 이 $X$에서는 상호 법칙의 꼴이 성립하지 않습니다.
:::

## 확인 질문

:::check[격자다각형의 h*-벡터]
$P$가 $2$차원 격자 다포체이고, $P$의 격자점 가운데 상대 내부에 드는 것이 $I$개, 들지 않는 것이 $B$개입니다. $h^*(P)$를 $I$와 $B$로 적어 보세요.

---

$L_P(1) = I + B$이므로 h\*-벡터의 (1)에 의해 $h^*_1(P) = I + B - 3$입니다. (3)에 의해 $h^*_2(P) = I$입니다. 따라서 $h^*(P) = (1,\ I + B - 3,\ I)$입니다. (3)의 부등식 $h^*_2 \le h^*_1$은 $B \ge 3$이라는 말입니다.
:::

:::check[안쪽에 격자점이 없는 삼차원 다포체]
$P$가 $3$차원 격자 다포체이고 격자점이 $6$개이며, $P$와 $2P$의 상대 내부에는 격자점이 없습니다. $h^*(P)$는 무엇입니까?

---

(4)의 $m$은 $3$ 이상이므로 $d + 1 - m \le 1$이고 $h^*_2(P) = h^*_3(P) = 0$입니다. $h^*_1(P) = 6 - 4 = 2$이므로 $h^*(P) = (1, 2, 0, 0)$입니다. $h^*_1(P) \ne 0$이므로 $m = 3$이고 $3P$의 상대 내부에는 격자점이 $2$개 있습니다. 삼각형 $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$을 밑면으로 하는 높이 $1$인 삼각기둥이 이런 다포체입니다.
:::
