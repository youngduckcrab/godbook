---
title: 에르하르트 다항식의 둘째 계수
title_en: The Second Coefficient of the Ehrhart Polynomial
aliases: [에르하르트 다항식의 최고차 다음 계수, 경계의 격자점과 에르하르트 다항식, second Ehrhart coefficient, second leading coefficient of the Ehrhart polynomial, boundary lattice points]
kind: theorem
field: convex-geometry
msc: ["52B20"]
level: undergrad
summary: "차원이 d ≥ 1 인 격자 다포체의 에르하르트 다항식에서 d − 1 차 계수는 패싯마다의 에르하르트 다항식의 최고차계수를 모두 더한 것의 절반이다. 늘린 다포체의 상대 내부에 들지 않는 격자점의 수를 두 가지로 세어 증명한다. 차원이 2 와 3 이면 다항식의 계수를 최고차계수와 격자점의 수만으로 모두 적을 수 있고, 평면에서는 픽의 정리를 다시 얻는다."
requires: [direction-space-of-a-convex-set, relative-interior-of-a-polytope, face-of-a-polytope, facets-of-a-polytope, polytope-face-examples, disjoint-union-count, sum-over-a-finite-set, polynomial-function, coefficients-of-polynomial-function, geometric-simplex, polytope, lattice-points-on-a-segment, volume-of-a-simplex, pick-theorem, reeve-tetrahedra, euler-relation-for-polytopes, lattice-polytope-and-counting-function, ehrhart-theorem, counting-and-volume, ehrhart-examples, ehrhart-macdonald-reciprocity]
proof: full
sources:
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "1 절, p.1"
    checked: original
    note: "출처는 a_{d−1} 이 패싯들의 상대 부피의 합의 절반이라는 것을 증명 없이 알려진 사실로 적는다. 상대 부피는 패싯이 놓인 초평면에서 정규화한 것이다. 이 항목은 정규화한 부피를 정하지 않고 그 자리에 패싯의 에르하르트 다항식의 최고차계수를 쓴다. 증명은 상호 법칙과 면의 상대 내부로의 분해로 한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Examples 의 1, p.91"
    checked: original
    note: "출처는 평면의 격자다각형의 에르하르트 다항식을 안쪽과 경계의 격자점의 수로 적고 이것이 픽의 공식과 같은 말이라고 한다. (3)이 이 식이고, 여기서는 픽의 정리를 쓰지 않고 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이고 $P \subseteq \mathbb{R}^N$은 차원이 $d = \dim P \ge 1$인 [[lattice-polytope-and-counting-function|격자 다포체]]이다. [[direction-space-of-a-convex-set|차원]]이 $N$보다 작아도 된다. $L_P$와 $L_{P^\circ}$는 그 항목의 것이고, 면과 진면과 패싯은 [[face-of-a-polytope|다포체의 면]], $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]]의 것이다. $\operatorname{ehr}_P$는 [[ehrhart-theorem|에르하르트 다항식]]이고
$$
\operatorname{ehr}_P(x) = \sum_{k=0}^{d} c_k x^k
$$
로 쓴다. $c_0 = 1$이다.

**면의 최고차계수.** $F$가 $P$의 공집합이 아닌 면이면 $F$도 격자 다포체이다. $\operatorname{ehr}_F$의 [[coefficients-of-polynomial-function|최고차계수]]를 $a_F$로 쓴다. 이것은 $F$의 차원과 같은 차수의 계수이다. $\dim F = 0$이면 $a_F = 1$이다. $a_P = c_d$이다. $a_F$는 언제나 양수이다. $\dim F < N$이면 $F$의 $\mathbb{R}^N$에서의 부피는 $0$이므로 $a_F$는 그 부피가 아니다.

다음이 성립한다.

1. (상대 내부에 들지 않는 격자점) $n$이 자연수이면 $nP - \operatorname{relint}(nP)$의 격자점의 수는
   $$
   \begin{aligned}
   &L_P(n) - L_{P^\circ}(n) \\
   &\quad = \sum_{F} L_{F^\circ}(n) = \sum_{k} 2c_k n^k
   \end{aligned}
   $$
   이다. $F$는 $P$의 진면 전체를, $k$는 $0 \le k \le d - 1$이고 $d - k$가 홀수인 정수 전체를 움직인다.
2. (둘째 계수) $P$의 패싯 $G$ 전체에 걸친 합으로
   $$
   c_{d-1} = \frac{1}{2} \sum_{G} a_G
   $$
   이다. 특히 $c_{d-1} > 0$이다.
3. (이차원) $d = 2$이고 $B$가 $P - \operatorname{relint} P$의 격자점의 수이면 $c_1 = \frac{B}{2}$이다. 따라서 모든 자연수 $n$에서
   $$
   \begin{aligned}
   L_P(n) &= a_P n^2 + \frac{B}{2}n + 1, \\
   L_{P^\circ}(n) &= a_P n^2 - \frac{B}{2}n + 1
   \end{aligned}
   $$
   이다. $N = 2$이면 $a_P$는 넓이 $\operatorname{vol}(P)$이고, 둘째 식의 $n = 1$인 경우가 [[pick-theorem|픽의 정리]]의 (1)의 등식이다.
4. (삼차원) $d = 3$이고 $P$의 격자점 가운데 $\operatorname{relint} P$에 드는 것이 $I$개, 들지 않는 것이 $B$개이면
   $$
   \begin{aligned}
   c_2 &= \frac{B}{2} - 1, \\
   c_1 &= \frac{B}{2} + I - a_P
   \end{aligned}
   $$
   이다. $N = 3$이면 $a_P$는 부피 $\operatorname{vol}(P)$이다.
:::

:::english
$N$ is a natural number and $P \subseteq \mathbb{R}^N$ is a lattice polytope of dimension $d = \dim P \ge 1$. The dimension may be less than $N$. $L_P$ and $L_{P^\circ}$ are those of that entry, faces, proper faces and facets are those of the entry on faces of a polytope, and $\operatorname{relint}$ is the relative interior. $\operatorname{ehr}_P$ is the Ehrhart polynomial, and we write
$$
\operatorname{ehr}_P(x) = \sum_{k=0}^{d} c_k x^k.
$$
We have $c_0 = 1$.

**Leading coefficients of faces.** If $F$ is a nonempty face of $P$, then $F$ is also a lattice polytope. We write $a_F$ for the leading coefficient of $\operatorname{ehr}_F$. This is the coefficient in degree equal to the dimension of $F$. If $\dim F = 0$, then $a_F = 1$. We have $a_P = c_d$. $a_F$ is always positive. If $\dim F < N$, the volume of $F$ in $\mathbb{R}^N$ is $0$, so $a_F$ is not that volume.

The following hold.

1. (Lattice points outside the relative interior) If $n$ is a natural number, the number of lattice points of $nP - \operatorname{relint}(nP)$ is
   $$
   \begin{aligned}
   &L_P(n) - L_{P^\circ}(n) \\
   &\quad = \sum_{F} L_{F^\circ}(n) = \sum_{k} 2c_k n^k.
   \end{aligned}
   $$
   Here $F$ runs over all proper faces of $P$, and $k$ over all integers with $0 \le k \le d - 1$ and $d - k$ odd.
2. (The second coefficient) As a sum over all facets $G$ of $P$,
   $$
   c_{d-1} = \frac{1}{2} \sum_{G} a_G.
   $$
   In particular $c_{d-1} > 0$.
3. (Dimension two) If $d = 2$ and $B$ is the number of lattice points of $P - \operatorname{relint} P$, then $c_1 = \frac{B}{2}$. Hence for all natural numbers $n$
   $$
   \begin{aligned}
   L_P(n) &= a_P n^2 + \frac{B}{2}n + 1, \\
   L_{P^\circ}(n) &= a_P n^2 - \frac{B}{2}n + 1.
   \end{aligned}
   $$
   If $N = 2$, then $a_P$ is the area $\operatorname{vol}(P)$, and the case $n = 1$ of the second formula is the equality in (1) of Pick's theorem.
4. (Dimension three) If $d = 3$ and, among the lattice points of $P$, $I$ lie in $\operatorname{relint} P$ and $B$ do not, then
   $$
   \begin{aligned}
   c_2 &= \frac{B}{2} - 1, \\
   c_1 &= \frac{B}{2} + I - a_P.
   \end{aligned}
   $$
   If $N = 3$, then $a_P$ is the volume $\operatorname{vol}(P)$.
:::

## 직관

작은 정육면체를 쌓아 만든 큰 정육면체에서 겉에 드러난 것의 수는 겉넓이에 거의 비례합니다. 늘린 다포체에서도 테두리의 격자점은 모두 패싯에 놓이고, 패싯 $G$에 놓인 것은 대략 $a_G n^{d-1}$개입니다. 두 패싯에 겹쳐 놓인 것은 차원이 더 낮은 면에 있으므로 $n$이 클 때 그에 비해 적습니다. 상호 법칙은 전체의 수에서 안쪽의 수를 뺀 것이 $2c_{d-1}n^{d-1}$으로 시작한다고 말합니다. 두 말을 견주면 둘째 계수가 나옵니다. 절반이 붙는 것은 안쪽만 센 수에서는 둘째 계수의 부호가 반대이기 때문입니다.

$a_G$는 패싯의 넓이나 길이가 아닙니다. 패싯이 놓인 평면 안의 격자점이 얼마나 성긴지를 이미 고려한 수입니다. 원점과 $(1, 1)$을 잇는 변은 길이가 $\sqrt{2}$이지만, $n$배로 늘리면 격자점이 $n + 1$개이므로 $a_G = 1$입니다.

(3)과 (4)는 차원이 작을 때 계수가 몇 개 되지 않아서 생기는 일입니다. 이차원에서는 상수항이 $1$이므로 최고차계수와 테두리의 격자점의 수가 다항식을 정합니다. 여기서는 삼각형으로 자르지 않고 픽의 정리를 얻습니다. 에르하르트의 정리와 상호 법칙, 최고차계수가 부피라는 사실만 쓰며, 이 사실들의 증명은 픽의 정리를 쓰지 않습니다.

## 증명

:::idea
$nP$를 면의 상대 내부로 나누면 $L_P(n) - L_{P^\circ}(n)$은 진면 $F$의 $L_{F^\circ}(n)$의 합이다. 왼쪽을 상호 법칙으로 $\operatorname{ehr}_P$의 계수로 적고, 오른쪽에서 차수가 $d - 1$인 것은 패싯의 항뿐임을 쓴다.
:::

:::hint
$\operatorname{ehr}_P(n) - (-1)^d \operatorname{ehr}_P(-n)$에서 $n^k$의 계수는 $\bigl(1 - (-1)^{d+k}\bigr)c_k$입니다.
:::

:::hint
(3)과 (4)는 (1)에 $n = 1$을 넣으면 나옵니다.
:::

:::proof
진술의 앞부분부터 본다. $c_0 = 1$은 에르하르트의 정리의 (4)이다. 공집합이 아닌 면이 격자 다포체인 것은 격자 다포체와 세는 함수의 (1)의 (ii)이다. 에르하르트의 정리의 (4)에 의해 $\operatorname{ehr}_F$의 차수는 $\dim F$이고, $\dim F = 0$이면 $\operatorname{ehr}_F$는 값이 $1$인 상수함수이므로 $a_F = 1$이다. $e = \dim F \ge 1$이면 $a_F = \frac{1}{e!}\sum_{i=0}^{e} h^*_i(F)$이고, $h^*_0(F) = 1$이며 나머지가 $0$ 이상이므로(에르하르트의 정리의 (2)) $a_F > 0$이다. $\dim F < N$이면 [[counting-and-volume|격자점의 개수와 부피]]의 (2)의 (i)에 의해 $F$의 부피는 $0$이다.

**(1)의 증명.** $\operatorname{relint}(nP) \subseteq nP$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $nP - \operatorname{relint}(nP)$의 격자점은 $L_P(n) - L_{P^\circ}(n)$개이다. 격자 다포체와 세는 함수의 (5)에 의해 $L_P(n)$은 $P$의 공집합이 아닌 면 $F$ 전체에 걸친 $L_{F^\circ}(n)$의 합이다. 공집합이 아닌 면은 $P$와 진면들이므로, $F = P$의 항을 옮기면([[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)) 첫 등식이 나온다. [[ehrhart-macdonald-reciprocity|에르하르트–맥도널드 상호 법칙]]의 (2)에 의해
$$
\begin{aligned}
&L_P(n) - L_{P^\circ}(n) \\
&\quad = \operatorname{ehr}_P(n) - (-1)^d \operatorname{ehr}_P(-n) \\
&\quad = \sum_{k=0}^{d} \bigl(1 - (-1)^{d+k}\bigr) c_k n^k
\end{aligned}
$$
이다. $d + k$와 $d - k$의 차 $2k$는 짝수이므로, 괄호 안의 수는 $d - k$가 홀수이면 $2$이고 짝수이면 $0$이다. $k = d$이면 $d - k = 0$은 짝수이다.

**(2)의 증명.** $P$의 진면 $F$마다 $g_F$를 $x$에서의 값이 $(-1)^{\dim F}\operatorname{ehr}_F(-x)$인 함수라 하자. 상호 법칙의 (2)에 의해 $g_F$는 차수가 $\dim F$이고 최고차계수가 $a_F$인 [[polynomial-function|다항함수]]이며, 모든 자연수 $n$에서 $g_F(n) = L_{F^\circ}(n)$이다. (1)에 의해, 값이 $\sum_k 2c_k x^k$($k$는 (1)과 같다)인 다항함수와 유한 개의 다항함수의 합 $\sum_F g_F$는(다포체의 면의 (2)에 의해 면은 유한 개이다) 모든 자연수에서 값이 같다. 다항함수의 계수와 차수의 (7)의 (ii)에 의해 두 함수는 같다. $x^{d-1}$의 계수를 견준다. $d - (d - 1) = 1$은 홀수이므로 앞의 함수에서는 $2c_{d-1}$이다. 다포체의 면의 (3)에 의해 진면의 차원은 $d - 1$ 이하이고, 차원이 $d - 1$인 진면이 패싯이다. $g_F$의 $x^{d-1}$의 계수는 $F$가 패싯이면 $a_F$이고 $\dim F < d - 1$이면 $0$이다. 따라서 $2c_{d-1} = \sum_G a_G$이다. [[facets-of-a-polytope|패싯]]의 (4)의 (i)을 면 $\emptyset$에 쓰면 $P$에는 패싯이 하나 이상 있고, 모든 $a_G > 0$이므로 $c_{d-1} > 0$이다.

**(3)의 증명.** $d = 2$이면 (1)의 $k$는 $1$뿐이므로 $n = 1$에서 $B = 2c_1$이다. $c_0 = 1$이고 $c_2 = a_P$이므로 첫 식이 나오고, 상호 법칙의 (2)에 의해 $L_{P^\circ}(n) = \operatorname{ehr}_P(-n)$이므로 둘째 식이 나온다. $N = 2$이면 격자점의 개수와 부피의 (3)에 의해 $a_P = \operatorname{vol}(P)$이다. 이때 둘째 식에 $n = 1$을 넣으면 $L_{P^\circ}(1) = \operatorname{vol}(P) - \frac{B}{2} + 1$이고, $\operatorname{vol}(P)$에 대해 풀면 픽의 정리의 (1)의 등식이다.

**(4)의 증명.** $d = 3$이면 (1)의 $k$는 $0$과 $2$이므로 $n = 1$에서 $B = 2c_2 + 2c_0 = 2c_2 + 2$이다. 또
$$
\begin{aligned}
I + B &= L_P(1) \\
&= a_P + c_2 + c_1 + 1
\end{aligned}
$$
이므로 $c_1 = I + B - 1 - a_P - \bigl(\frac{B}{2} - 1\bigr) = \frac{B}{2} + I - a_P$이다. $N = 3$이면 격자점의 개수와 부피의 (3)에 의해 $a_P = \operatorname{vol}(P)$이다.
:::

## 예시와 반례

:::example[변마다 격자점이 다른 삼각형]
$P = \operatorname{conv}\{(0, 0), (4, 2), (0, 3)\}$이라 합시다. [[lattice-points-on-a-segment|선분 위의 격자점]]의 (3)에 의해, 세 변을 $n$배로 늘리면 $(0, 0)$과 $(4, 2)$를 잇는 변에는 격자점이 $2n + 1$개, $(4, 2)$와 $(0, 3)$을 잇는 변에는 $n + 1$개, $(0, 3)$과 $(0, 0)$을 잇는 변에는 $3n + 1$개 있습니다. 따라서 세 패싯의 $a_G$는 $2$, $1$, $3$이고 (2)에 의해 일차 계수는 $\tfrac{2 + 1 + 3}{2} = 3$입니다. [[volume-of-a-simplex|단체의 부피]]의 (1)에 의해 넓이는 $\tfrac{1}{2} \lvert 4 \cdot 3 - 2 \cdot 0 \rvert = 6$이므로
$$
\begin{aligned}
L_P(n) &= 6n^2 + 3n + 1, \\
L_{P^\circ}(n) &= 6n^2 - 3n + 1
\end{aligned}
$$
입니다. $n = 1$에서 격자점은 $10$개이고 그 가운데 안쪽에 $4$개, 변 위에 $6$개 있습니다.
:::

:::example[정육면체의 겉과 안]
$P = [0, 1]^3$이면 $L_P(n) = (n + 1)^3 = n^3 + 3n^2 + 3n + 1$입니다. 패싯은 좌표 하나가 $0$이거나 $1$인 여섯 개이고([[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)), 패싯마다 $n$배로 늘린 것의 격자점이 $(n + 1)^2$개이므로 $a_G = 1$입니다. (2)의 오른쪽은 $\tfrac{6}{2} = 3$입니다. (4)로 보아도 $B = 8$, $I = 0$, $a_P = 1$에서 $c_2 = 3$, $c_1 = 4 + 0 - 1 = 3$입니다. (1)의 합은 $6n^2 + 2$이고, $n = 1, 2$에서 $8$, $26$입니다. $26$은 $3 \times 3 \times 3$으로 쌓은 $27$개의 점에서 한가운데 하나를 뺀 수입니다.
:::

:::counterexample[변의 길이로 바꾼 식]
$P = \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$의 세 변의 길이는 $1$, $1$, $\sqrt{2}$입니다. (2)에서 $a_G$ 대신 길이를 쓰면 일차 계수가 $\tfrac{2 + \sqrt{2}}{2}$가 되어, $\tfrac{1}{2}n^2 + \tfrac{2 + \sqrt{2}}{2}n + 1$은 $n = 1$에서 정수가 아닙니다. 실제로는 세 변의 $a_G$가 모두 $1$이고 일차 계수는 $\tfrac{3}{2}$입니다.
:::

## 확인 질문

:::check[리브의 사면체의 패싯]
$R_r$이 [[reeve-tetrahedra|리브의 사면체]]일 때, 네 패싯의 $a_G$를 구해 보세요. [[ehrhart-examples|에르하르트 다항식의 예]]의 (4)에 의해 $\operatorname{ehr}_{R_r}$의 $x^2$의 계수는 $1$입니다.

---

$R_r$은 네 점의 볼록 껍질이고 부피가 $\tfrac{r}{6} > 0$이므로 차원이 $3$입니다. [[polytope|다포체]]의 (3)의 (ii)에 의해 $R_r$은 [[geometric-simplex|기하적 단체]]이고, 단체, 정육면체, 교차다포체의 면의 (1)에 의해 패싯은 네 개입니다. 패싯 $G$는 차원이 $2$이고 $a_G = \tfrac{1}{2}\sum_i h^*_i(G) \ge \tfrac{1}{2}$입니다. (2)에 의해 네 수의 합은 $2$이므로 모두 $\tfrac{1}{2}$입니다. 패싯의 넓이는 $r$과 함께 커지는 것이 있지만 $a_G$는 $r$에 상관없습니다.
:::

:::check[격자 다포체의 오일러 관계]
(2)의 증명에 나온 $g_F$들로 $\operatorname{ehr}_P$를 적고 $x = 0$을 넣으면 무엇이 나옵니까?

---

$L_P(n)$은 공집합이 아닌 면 전체에 걸친 $L_{F^\circ}(n) = g_F(n)$의 합이므로, $g_P$까지 더하면 $\operatorname{ehr}_P = \sum_{F \ne \emptyset} g_F$입니다. 상호 법칙의 (2)에 의해 $g_F$의 상수항은 $(-1)^{\dim F}$이고 $\operatorname{ehr}_P$의 상수항은 $1$이므로
$$
\sum_{F \ne \emptyset} (-1)^{\dim F} = 1
$$
입니다. 이것은 격자 다포체에서 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 (1)입니다.
:::
