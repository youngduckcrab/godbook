---
title: 격자점의 개수와 부피
title_en: Lattice Point Counts and Volume
aliases: [에르하르트 다항식의 최고차계수, 부피와 격자점의 극한, 다포체의 부피, leading coefficient of the Ehrhart polynomial, volume by counting lattice points]
kind: theorem
field: real-analysis
msc: ["52B20", "26B15", "28A75"]
level: undergrad
summary: "조르당 가측 집합을 n 배로 늘리며 격자점을 세어 n 의 공간 차원만큼의 거듭제곱으로 나누면 부피로 수렴한다. 다포체는 조르당 가측이고, 단체 분할의 가장 큰 단체들의 부피의 합이 그 부피이다. 그래서 차원이 공간의 차원과 같은 격자 다포체에서는 에르하르트 다항식의 최고차계수가 부피이다. 차원이 더 낮으면 부피는 0 이고 최고차계수는 양수이다."
requires: [jordan-measurable-set, jordan-measurable-set-operations, set-of-content-zero, closed-box-in-rn, partition-of-a-box, inner-and-outer-approximation-by-boxes, limit-of-sequence, limit-of-sum-and-product, limit-is-unique, archimedean-property, polynomial-function, coefficients-of-polynomial-function, factorial, polytope, direction-space-of-a-convex-set, relative-interior-of-a-polytope, regular-triangulation-of-a-polytope, purity-of-the-regular-triangulation, lattice-polytope-and-counting-function, ehrhart-theorem, volume-of-a-simplex]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절, 정규화한 부피를 정하는 문단과 그 뒤의 예, p.90; Proposition 5.4.2, p.91"
    checked: original
    note: "출처는 에르하르트 다항식의 최고차계수가 부피라는 것을, P 안의 간격 1/n 인 격자점마다 부피 1/n^d 인 정육면체를 놓아 부피를 어림하는 개요로 설명한다. 이 항목은 같은 생각을 (1)에서 모든 조르당 가측 집합에 대하여 상자의 균등 분할로 증명한다. 정육면체의 중심 대신 좌표가 가장 작은 꼭짓점을 격자점에 맞춘다. 차원이 낮은 다포체에서 출처는 다포체를 품는 아핀 부분공간의 격자로 정규화한 부피를 쓴다. 예시 '평면에 놓인 선분' 은 p.90 의 (1, 1) 과 (4, 7) 을 잇는 선분과 같은 발상이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "1 절, p.1"
    checked: original
    note: "출처는 최고차계수가 부피라고 적으면서 이 부피를 상대적인 부피라고 한다. 이 항목의 부피는 공간 전체의 조르당 부피이므로 (3)은 차원이 공간의 차원과 같을 때만 말하고, 더 낮은 차원에서 성립하는 것은 (4)에 따로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이고, 수열의 극한은 [[limit-of-sequence|수열의 극한]]의 것이다. $X \subseteq \mathbb{R}^N$에 대하여 $nX = \{nx : x \in X\}$이다. [[polytope|다포체]] $P$에 대한 $L_P$, $L_{P^\circ}$와 격자 다포체는 [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]]의 것이고, $\operatorname{ehr}_P$와 $h^*_i(P)$는 [[ehrhart-theorem|에르하르트의 정리]]의 것이다. $\operatorname{conv}$는 볼록 껍질, $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]], $\dim$은 [[direction-space-of-a-convex-set|차원]], $N!$은 [[factorial|계승]]이다. 다음이 성립한다.

1. (격자점으로 부피 구하기) $E \subseteq \mathbb{R}^N$이 조르당 가측이면 모든 자연수 $n$에서 $\mathbb{Z}^N \cap nE$는 유한집합이고
   $$
   \lim_{n \to \infty} \frac{|\mathbb{Z}^N \cap nE|}{n^N} = \operatorname{vol}(E)
   $$
   이다.
2. (다포체의 부피) $P \subseteq \mathbb{R}^N$이 다포체라 하자. 격자 다포체가 아니어도 된다.
   - (i) $P$와 $\operatorname{relint} P$는 조르당 가측이고 $\operatorname{vol}(\operatorname{relint} P) = \operatorname{vol}(P)$이다. $\dim P = N$이면 $\operatorname{vol}(P) > 0$이고, $\dim P < N$이면 $\operatorname{vol}(P) = 0$이다.
   - (ii) $\dim P = N$이고 $\omega$가 $P$의 [[regular-triangulation-of-a-polytope|구별하는 무게]]이면, $\operatorname{vol}(P)$는 $|A| = N + 1$인 $A \in \mathcal{K}_\omega$ 전체에 걸친 $\operatorname{vol}(\operatorname{conv} A)$의 합이다.
   - (iii) $n$번째 항이 $\frac{L_P(n)}{n^N}$인 수열과 $\frac{L_{P^\circ}(n)}{n^N}$인 수열은 모두 $\operatorname{vol}(P)$로 수렴한다.
3. (최고차계수) $P \subseteq \mathbb{R}^N$이 격자 다포체이고 $\dim P = N$이면 $\operatorname{ehr}_P$의 최고차계수는 $\operatorname{vol}(P)$이고
   $$
   h^*_0(P) + \cdots + h^*_N(P) = N!\operatorname{vol}(P)
   $$
   이다. 특히 $N!\operatorname{vol}(P)$는 자연수이다.
4. (차원이 낮은 경우) $P \subseteq \mathbb{R}^N$이 격자 다포체이고 $d = \dim P$가 $1 \le d < N$이면, $\operatorname{vol}(P) = 0$이지만 $\operatorname{ehr}_P$의 최고차계수는
   $$
   \lim_{n \to \infty} \frac{L_P(n)}{n^d} = \frac{h^*_0(P) + \cdots + h^*_d(P)}{d!}
   $$
   이고 이 수는 $\frac{1}{d!}$ 이상이다.
:::

:::english
$N$ is a natural number. Jordan measurability and the volume $\operatorname{vol}$ are those of the entry on Jordan measurable sets, and limits of sequences are those of that entry. For $X \subseteq \mathbb{R}^N$ we put $nX = \{nx : x \in X\}$. For a polytope $P$, the functions $L_P$, $L_{P^\circ}$ and lattice polytopes are those of the entry on lattice polytopes and the counting function, and $\operatorname{ehr}_P$ and $h^*_i(P)$ are those of Ehrhart's theorem. $\operatorname{conv}$ is the convex hull, $\operatorname{relint}$ the relative interior, $\dim$ the dimension and $N!$ the factorial. The following hold.

1. (Volume from lattice points) If $E \subseteq \mathbb{R}^N$ is Jordan measurable, then $\mathbb{Z}^N \cap nE$ is a finite set for all natural numbers $n$, and
   $$
   \lim_{n \to \infty} \frac{|\mathbb{Z}^N \cap nE|}{n^N} = \operatorname{vol}(E).
   $$
2. (Volume of a polytope) Let $P \subseteq \mathbb{R}^N$ be a polytope. It need not be a lattice polytope.
   - (i) $P$ and $\operatorname{relint} P$ are Jordan measurable and $\operatorname{vol}(\operatorname{relint} P) = \operatorname{vol}(P)$. If $\dim P = N$, then $\operatorname{vol}(P) > 0$, and if $\dim P < N$, then $\operatorname{vol}(P) = 0$.
   - (ii) If $\dim P = N$ and $\omega$ is a generic weight of $P$, then $\operatorname{vol}(P)$ is the sum of $\operatorname{vol}(\operatorname{conv} A)$ over all $A \in \mathcal{K}_\omega$ with $|A| = N + 1$.
   - (iii) The sequence with $n$-th term $\frac{L_P(n)}{n^N}$ and the sequence with $n$-th term $\frac{L_{P^\circ}(n)}{n^N}$ both converge to $\operatorname{vol}(P)$.
3. (Leading coefficient) If $P \subseteq \mathbb{R}^N$ is a lattice polytope and $\dim P = N$, then the leading coefficient of $\operatorname{ehr}_P$ is $\operatorname{vol}(P)$, and
   $$
   h^*_0(P) + \cdots + h^*_N(P) = N!\operatorname{vol}(P).
   $$
   In particular, $N!\operatorname{vol}(P)$ is a natural number.
4. (Lower dimension) If $P \subseteq \mathbb{R}^N$ is a lattice polytope and $d = \dim P$ satisfies $1 \le d < N$, then $\operatorname{vol}(P) = 0$, but the leading coefficient of $\operatorname{ehr}_P$ is
   $$
   \lim_{n \to \infty} \frac{L_P(n)}{n^d} = \frac{h^*_0(P) + \cdots + h^*_d(P)}{d!},
   $$
   and this number is at least $\frac{1}{d!}$.
:::

## 직관

$nE$의 정수점을 세는 것은 $E$ 안에서 간격이 $\frac{1}{n}$인 격자점을 세는 것과 같습니다. 그 격자점마다 한 변이 $\frac{1}{n}$인 작은 정육면체를 하나씩 붙이면, 이 정육면체들은 $E$를 거의 채웁니다. 어긋나는 것은 $E$의 경계에 걸친 정육면체뿐이고, 조르당 가측이라는 것은 그 부피의 합이 $n$이 커질 때 $0$으로 간다는 뜻입니다.

격자 다포체에서는 격자점의 수가 다항식이므로, $n^N$으로 나눈 극한은 $t^N$의 계수입니다. 그래서 정수를 세어 얻은 다항식 안에 부피가 들어 있습니다. $h^*_i$는 평행육면체의 격자점을 센 수이므로, 그 합이 부피의 $N!$배라는 것은 단체들의 평행육면체의 부피를 더한 것으로 읽을 수도 있습니다.

차원이 $N$보다 낮으면 $n^N$으로 나누는 것이 너무 큰 수로 나누는 것이어서 극한은 $0$입니다. $n^d$으로 나누어야 양수가 나오고, 이 수는 $\mathbb{R}^N$에서의 부피가 아닙니다.

## 증명

:::idea
(1)은 $E$를 품는 큰 상자를 한 변이 $\frac{1}{n}$인 정육면체로 나누고, 정육면체마다 좌표가 가장 작은 꼭짓점을 본다. 이 꼭짓점이 $E$에 드는 정육면체의 수는 $E$에 통째로 드는 것의 수와 $E$와 만나는 것의 수 사이에 있다. (2)는 다포체를 단체로 덮는다. (3)과 (4)는 다항식의 극한이다.
:::

:::hint
꼭짓점이 $N$개 이하인 볼록 껍질은 점 하나를 되풀이해 적어 점 $N + 1$개의 볼록 껍질로 볼 수 있습니다. 그러면 단체의 부피의 식에서 행렬식이 $0$입니다.
:::

:::proof
**(1)의 증명.** $E$는 유계이므로(조르당 가측 집합과 부피의 (1)의 (ii)와 (iii)) 모든 $x \in E$와 모든 $k$에서 $|x_k| < r$인 자연수 $r$이 있다([[archimedean-property|아르키메데스 성질]]의 1). 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 [[closed-box-in-rn|닫힌 상자]]를 $R$라 하자. $R$은 비퇴화이고 $E \subseteq R$이다.

자연수 $n$에 대하여 $R$의 $2rn$등분 [[partition-of-a-box|균등 분할]]을 $\mathbf{P}$라 하자. 작은 상자의 변의 길이는 모두 $\frac{1}{n}$이고 부피는 $\frac{1}{n^N}$이다(상자의 분할의 (7)). $\alpha \in \Lambda(\mathbf{P})$에 대하여 작은 상자 $R_\alpha$에서 좌표가 가장 작은 꼭짓점, 곧 $k$번째 좌표가 $-r + \frac{\alpha(k) - 1}{n}$인 점을 $a_\alpha$라 하자. $1 \le \alpha(k) \le 2rn$이므로 $\alpha$를 $na_\alpha$로 보내는 함수는 $\Lambda(\mathbf{P})$에서, 모든 $k$에서 $-rn \le y_k < rn$인 $y \in \mathbb{Z}^N$ 전체의 집합으로의 전단사이다. $y \in \mathbb{Z}^N \cap nE$이면 $|y_k| < rn$이므로 $y$는 이 집합에 든다. 따라서 $\mathbb{Z}^N \cap nE$는 유한집합이고, 그 원소의 개수는 $a_\alpha \in E$인 $\alpha$의 개수와 같다.

$R_\alpha \subseteq E$이면 $a_\alpha \in E$이고, $a_\alpha \in E$이면 $R_\alpha \cap E \ne \emptyset$이다. [[inner-and-outer-approximation-by-boxes|상자들로 안팎에서 어림하기]]의 $\Lambda^-(\mathbf{P}, E)$와 $\Lambda^+(\mathbf{P}, E)$로 쓰면
$$
\begin{aligned}
|\Lambda^-(\mathbf{P}, E)| &\le |\mathbb{Z}^N \cap nE| \\
&\le |\Lambda^+(\mathbf{P}, E)|
\end{aligned}
$$
이다. 양수 $\varepsilon$을 잡자. 그 항목의 (3)의 (ii)에 의해 자연수 $M$이 있어 $2rn \ge M$이면
$$
\begin{aligned}
\operatorname{vol}(E) - \varepsilon &< \frac{|\Lambda^-(\mathbf{P}, E)|}{n^N}, \\
\frac{|\Lambda^+(\mathbf{P}, E)|}{n^N} &< \operatorname{vol}(E) + \varepsilon
\end{aligned}
$$
이다. $n \ge M$이면 $2rn \ge M$이므로 $\operatorname{vol}(E) - \varepsilon < \frac{|\mathbb{Z}^N \cap nE|}{n^N} < \operatorname{vol}(E) + \varepsilon$이다.

**(2)의 (i), (ii)의 증명.** 먼저 다음을 보인다.

(가) $B \subseteq \mathbb{R}^N$이 원소가 $N$개 이하인 공집합이 아닌 유한집합이면 $\operatorname{conv} B$는 부피가 $0$이다. $B$의 원소를 모두 쓰되 같은 것을 되풀이해 $v_0, v_1, \dots, v_N$으로 늘어놓는다. $N + 1$개의 점이 서로 다르지 않으므로 [[volume-of-a-simplex|단체의 부피]]의 (2)에 의해 $\operatorname{vol}(\operatorname{conv} B) > 0$이 아니다. 같은 항목의 (1)에 의해 $\operatorname{conv} B$는 조르당 가측이고 부피는 $0$ 이상이므로 $0$이다. 조르당 가측이고 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]이다(조르당 가측 집합과 부피의 (3)).

$d = \dim P$라 하자. 구별하는 무게 $\omega$를 하나 잡는다. (ii)에서는 주어진 것을 쓴다. [[purity-of-the-regular-triangulation|차원이 가장 높은 단체로 덮기]]의 (1)에 의해 $P$는 $|A| = d + 1$인 $A \in \mathcal{K}_\omega$에 대한 $\operatorname{conv} A$들의 합집합이고, 이런 $A$는 유한 개이다.

$d < N$이면 $|A| \le N$이므로 (가)에 의해 $\operatorname{conv} A$는 모두 부피가 $0$이고, 유한 개의 합집합인 $P$와 그 부분집합 $\operatorname{relint} P$도 부피가 $0$이다(부피가 $0$인 집합의 (2)의 (ii)와 (1)의 (i)). 따라서 둘 다 조르당 가측이고 부피는 $0$이다.

$d = N$이라 하자. $|A| = N + 1$이고 $A$는 기하적으로 독립이므로(무게로 만드는 단체 분할의 (2)) 단체의 부피의 (1)과 (2)에 의해 $\operatorname{conv} A$는 조르당 가측이고 부피가 양수이다. $A \ne B$가 이런 두 집합이면 무게로 만드는 단체 분할의 (4)에 의해 $\operatorname{conv} A \cap \operatorname{conv} B = \operatorname{conv}(A \cap B)$이다. $|A| = |B| = N + 1$이고 $A \ne B$이므로 $|A \cap B| \le N$이고, $A \cap B = \emptyset$이면 이 집합은 공집합이다. 따라서 (가)에 의해 두 단체의 교집합은 부피가 $0$이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (4)에 의해 $P$는 조르당 가측이고 $\operatorname{vol}(P)$는 $\operatorname{vol}(\operatorname{conv} A)$들의 합이다. 합하는 항은 하나 이상 있고 모두 양수이므로 $\operatorname{vol}(P) > 0$이다. 또 상대 내부의 (3)에 의해 $\operatorname{relint} P = \operatorname{Int} P$이므로 조르당 가측 집합의 연산의 (2)와 (5)에 의해 $\operatorname{relint} P$는 조르당 가측이고 부피는 $\operatorname{vol}(P)$이다.

**(2)의 (iii)의 증명.** $L_P(n) = |\mathbb{Z}^N \cap nP|$이고, $\operatorname{relint}(nP) = n \operatorname{relint} P$이므로(격자 다포체와 세는 함수의 (2)) $L_{P^\circ}(n) = |\mathbb{Z}^N \cap n \operatorname{relint} P|$이다. (i)에 의해 (1)을 $E = P$와 $E = \operatorname{relint} P$에 쓴다.

**(3)과 (4)의 증명.** $d = \dim P \ge 1$이라 하고 $\operatorname{ehr}_P$의 $t^k$의 [[coefficients-of-polynomial-function|계수]]를 $a_k$라 하자. 에르하르트의 정리의 (4)에 의해 $\operatorname{ehr}_P$의 차수는 $d$이고 $a_d = \frac{1}{d!}\sum_{i=0}^{d} h^*_i(P)$이다. 자연수 $n$에서 $\operatorname{ehr}_P(n) = L_P(n)$이므로([[polynomial-function|다항함수]]의 (3))
$$
\frac{L_P(n)}{n^d} = a_d + \sum_{k=0}^{d-1} a_k \Bigl(\frac{1}{n}\Bigr)^{d-k}
$$
이다. $\frac{1}{n}$은 $0$으로 수렴하고(아르키메데스 성질의 3) $d - k \ge 1$이므로, [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 오른쪽은 $a_d$로 수렴한다.

$d = N$이면 (2)의 (iii)과 [[limit-is-unique|극한의 유일성]]에 의해 $a_N = \operatorname{vol}(P)$이고, $N!$을 곱하면 둘째 등식이다. 왼쪽은 정수이고 $h^*_0(P) = 1$이며 나머지는 $0$ 이상이므로 자연수이다. $d < N$이면 (2)의 (i)에 의해 $\operatorname{vol}(P) = 0$이고, $h^*_0(P) = 1$이므로 $a_d \ge \frac{1}{d!}$이다.
:::

## 예시와 반례

:::example[육각형의 넓이]
꼭짓점이 $\pm(1, 0)$, $\pm(0, 1)$, $\pm(1, 1)$인 육각형 $P$는 $L_P(1) = 7$, $L_P(2) = 19$이고 $h^*_0, h^*_1, h^*_2$는 차례로 $1$, $4$, $1$입니다. (3)에 의해 넓이는 $\tfrac{1 + 4 + 1}{2} = 3$입니다. 원점과 이웃한 두 꼭짓점이 만드는 삼각형 여섯 개로 나누면 하나의 넓이가 $\tfrac{1}{2}$이므로 역시 $3$입니다.
:::

:::example[평면에 놓인 선분]
$P = \operatorname{conv}\{(0, 0), (2, 2)\} \subseteq \mathbb{R}^2$에서는 $L_P(n) = 2n + 1$입니다. $\tfrac{L_P(n)}{n^2}$은 넓이 $0$으로 수렴하고, $\tfrac{L_P(n)}{n}$은 $2$로 수렴합니다. 선분의 길이는 $2\sqrt{2}$이므로 (4)의 수는 유클리드 거리로 잰 길이와도 다릅니다. $2$는 선분을 격자점이 자르는 토막의 수입니다.
:::

:::counterexample[조르당 가측이 아닌 집합]
$E = \mathbb{Q} \cap [0, 1] \subseteq \mathbb{R}^1$이면 $nE$의 격자점은 $0, 1, \dots, n$이고 $\tfrac{n + 1}{n}$은 $1$로 수렴합니다. $E$의 경계는 $[0, 1]$ 전체여서 부피가 $0$이 아니므로 $E$는 조르당 가측이 아니고, 이 극한을 $E$의 부피라고 부를 수 없습니다. $E$를 $[0, 1]$의 무리수 전체에 $0$과 $1$을 더한 집합으로 바꾸면 $nE$의 격자점은 $0$과 $n$뿐이고 극한은 $0$입니다. 두 집합 모두 $[0, 1]$에서 촘촘한데도 극한이 다릅니다.
:::

## 확인 질문

:::check[원판의 넓이]
중심이 원점이고 반지름이 $1$인 원판을 $E$라 할 때 (1)은 무엇을 말합니까?

---

$nE$의 격자점은 $a^2 + b^2 \le n^2$인 정수의 쌍 $(a, b)$입니다. (1)에 의해 이런 쌍의 수를 $n^2$으로 나눈 것이 원판의 넓이로 수렴합니다. $n = 1$이면 $5$개, $n = 2$이면 $13$개, $n = 10$이면 $317$개이므로 나눈 값은 $5$, $3.25$, $3.17$입니다.
:::

:::check[부피로 h* 의 합 구하기]
$2$차원 격자 다포체 $P \subseteq \mathbb{R}^2$의 넓이가 $\tfrac{3}{2}$이고 격자점이 $4$개이면 $h^*_2(P)$는 얼마입니까?

---

합은 $2 \cdot \tfrac{3}{2} = 3$이고 $h^*_0(P) = 1$, $h^*_1(P) = 4 - 3 = 1$이므로 $h^*_2(P) = 1$입니다. 꼭짓점이 $(0, 0)$, $(1, 2)$, $(2, 1)$인 삼각형이 그렇습니다.
:::
