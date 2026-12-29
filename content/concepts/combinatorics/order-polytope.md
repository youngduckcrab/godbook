---
title: 순서 다포체와 순서다항식
title_en: Order Polytopes and Order Polynomials
aliases: [순서 다포체, 순서다항식, 순서를 지키는 함수의 개수, order polytope, order polynomial, strict order polynomial]
kind: theorem
field: combinatorics
msc: ["06A07", "52B20", "05A15"]
level: undergrad
summary: "유한 부분순서집합에서 0 과 1 사이의 실수로 가는 순서를 지키는 함수 전체는 격자 다포체이다. 그 격자점을 세면 순서를 지키는 함수의 개수가 다항식임을 알 수 있고, 최고차계수는 선형 확장의 수를 계승으로 나눈 것이다. 이 다항식에 음의 정수를 넣으면 부호를 빼고 엄격하게 순서를 지키는 함수의 개수가 나온다."
requires: [order-preserving-map, covering-relation-and-hasse-diagram, chain-and-initial-segment, linear-extension, number-of-functions, number-of-subsets-of-given-size, number-of-multisets, binomial-coefficient, factorial, order-of-symmetric-group, convex-hull-of-a-set, extreme-point, polytope, faces-by-active-inequalities, relative-interior-of-a-polytope, polynomial-function, coefficients-of-polynomial-function, archimedean-property, limit-of-sum-and-product, limits-preserve-inequalities, lattice-polytope-and-counting-function, ehrhart-theorem, counting-and-volume, ehrhart-examples, ehrhart-macdonald-reciprocity]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.3 절, p.67–68; 5 장의 순서 다포체, p.85, p.86, p.93"
    checked: original
    note: "출처는 순서다항식을 정하고 부분순서집합의 시작 마디로 이루어진 순서격자의 제타 다항식과 같다는 것에서 차수와 최고차계수를 얻는다. 5 장에서는 순서 다포체의 부등식, 꼭짓점, 에르하르트 다항식, 부피를 증명 없이 적는다. p.85 는 좌표가 0 이상이라는 부등식과 순서의 부등식만 적고, 이 항목은 좌표가 1 이하라는 조건도 함께 둔다. 출처의 선형 확장은 부분순서집합에서 번호로 가는 전단사이고, 여기서는 번호에서 부분순서집합으로 가는 전단사이다. p.86 의 꼭짓점은 시작 마디의 바깥에 있는 원소의 좌표가 1 인 점들이고 (1)과 같다. 이 항목의 증명은 제타 다항식을 쓰지 않고 다포체와 개수의 어림으로 한다. 확인 질문 '값이 하나 또는 둘인 함수' 의 시작 마디로 세는 방법은 Proposition 4.3.2 의 증명과 같은 발상이다. 예시 '사슬과 반사슬' 의 반사슬과 예시 '아래에 하나, 위에 둘' 의 선형 확장의 수는 p.68 Example 4.3.4 의 첫째 식과 셋째 식(나무 꼴의 순서)의 경우이다."
  - ref: ferroni-higashitani-ehrhart-examples
    loc: "6 절 Order polytopes, p.37; 4.2 절 Theorem 4.6 의 증명과 Figure 3, p.22; 2.3 절 Example 2.8, p.8"
    checked: original
    note: "출처는 순서 다포체를 정육면체와 부등식들의 교집합으로 정하고 순서다항식과 가깝다고만 적는다. 이 항목의 정의가 이것이다. 예시 '아래에 하나, 위에 둘' 은 Figure 3 의 부분순서집합에서 n = 2 인 경우이고, 그 순서 다포체의 격자점의 수가 거듭제곱의 합이라는 것은 Example 2.8 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(Q, \preceq)$는 [[covering-relation-and-hasse-diagram|유한 부분순서집합]]이고 $d = |Q| \ge 1$이다. 순서를 지키는 함수와 엄격하게 순서를 지키는 함수는 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이고, 정수의 집합과 $\mathbb{R}$에는 보통의 순서를 준다. $e(Q)$는 $Q$의 [[linear-extension|선형 확장]]의 개수, $d!$은 [[factorial|계승]]이다. $L_P$, $L_{P^\circ}$, 격자 다포체는 [[lattice-polytope-and-counting-function|격자 다포체와 세는 함수]], $\operatorname{ehr}_P$는 [[ehrhart-theorem|에르하르트의 정리]]의 것이다.

**함수의 개수.** 자연수 $n$에 대하여 $\operatorname{Op}_Q(n)$은 순서를 지키는 함수 $Q \to \{1, \dots, n\}$의 개수이고, $\operatorname{Op}^{<}_Q(n)$은 엄격하게 순서를 지키는 함수 $Q \to \{1, \dots, n\}$의 개수이다. $\operatorname{Op}^{<}_Q(0) = 0$으로 둔다.

**순서 다포체.** 전단사 $b : \{1, \dots, d\} \to Q$를 하나 정한다. 함수 $f : Q \to \mathbb{R}$를 $i$번째 좌표가 $f(b(i))$인 점 $f \circ b \in \mathbb{R}^d$와 같은 것으로 본다. 순서를 지키는 함수 $f : Q \to \mathbb{R}$ 가운데 모든 $x \in Q$에서 $0 \le f(x) \le 1$인 것 전체를 $\mathbb{R}^d$의 부분집합으로 보아 $P_Q$로 쓰고 $Q$의 **순서 다포체**(order polytope)라 한다. $b$를 바꾸면 좌표의 순서만 바뀌며, 아래의 어느 결론도 $b$에 상관없다.

다음이 성립한다.

1. (격자 다포체) $P_Q$는 차원이 $d$인 격자 다포체이다. $\operatorname{ext} P_Q$는 $Q$의 [[chain-and-initial-segment|시작 마디]] $D$마다 $D$에서 $0$이고 $Q - D$에서 $1$인 함수를 하나씩 모은 것이다. $\operatorname{relint} P_Q$는 엄격하게 순서를 지키고 모든 $x \in Q$에서 $0 < f(x) < 1$인 $f$ 전체의 집합이다.
2. (격자점) $0$ 이상인 모든 정수 $n$에서 $L_{P_Q}(n) = \operatorname{Op}_Q(n + 1)$이고, 모든 자연수 $n$에서 $L_{P_Q^\circ}(n) = \operatorname{Op}^{<}_Q(n - 1)$이다.
3. (**순서다항식**) 모든 자연수 $n$에서 값이 $\operatorname{Op}_Q(n)$인 [[polynomial-function|다항함수]] $\mathbb{R} \to \mathbb{R}$가 정확히 하나 있다. 이것을 $Q$의 순서다항식(order polynomial)이라 하고 같은 기호 $\operatorname{Op}_Q$로 쓴다. 모든 실수 $x$에서 $\operatorname{Op}_Q(x) = \operatorname{ehr}_{P_Q}(x - 1)$이다. $\operatorname{Op}_Q$의 차수는 $d$이고 $\operatorname{Op}_Q(0) = 0$이며, 최고차계수는
   $$
   \operatorname{vol}(P_Q) = \frac{e(Q)}{d!}
   $$
   이다.
4. (상호 법칙) $0$ 이상인 모든 정수 $n$에서
   $$
   \operatorname{Op}^{<}_Q(n) = (-1)^d \operatorname{Op}_Q(-n)
   $$
   이다.
:::

:::english
$(Q, \preceq)$ is a finite partially ordered set and $d = |Q| \ge 1$. Order-preserving maps and strictly order-preserving maps are those of the entry on order-preserving maps, and sets of integers and $\mathbb{R}$ carry the usual order. $e(Q)$ is the number of linear extensions of $Q$, and $d!$ is the factorial. $L_P$, $L_{P^\circ}$ and lattice polytopes are those of the entry on lattice polytopes and counting functions, and $\operatorname{ehr}_P$ is that of Ehrhart's theorem.

**Numbers of maps.** For a natural number $n$, $\operatorname{Op}_Q(n)$ is the number of order-preserving maps $Q \to \{1, \dots, n\}$, and $\operatorname{Op}^{<}_Q(n)$ is the number of strictly order-preserving maps $Q \to \{1, \dots, n\}$. We put $\operatorname{Op}^{<}_Q(0) = 0$.

**The order polytope.** Fix a bijection $b : \{1, \dots, d\} \to Q$. We identify a function $f : Q \to \mathbb{R}$ with the point $f \circ b \in \mathbb{R}^d$ whose $i$-th coordinate is $f(b(i))$. The set of all order-preserving functions $f : Q \to \mathbb{R}$ with $0 \le f(x) \le 1$ for all $x \in Q$, regarded as a subset of $\mathbb{R}^d$, is written $P_Q$ and called the **order polytope** of $Q$. Changing $b$ only changes the order of the coordinates, and none of the conclusions below depends on $b$.

The following hold.

1. (A lattice polytope) $P_Q$ is a lattice polytope of dimension $d$. $\operatorname{ext} P_Q$ consists of one function for each initial segment $D$ of $Q$, namely the one that is $0$ on $D$ and $1$ on $Q - D$. $\operatorname{relint} P_Q$ is the set of all strictly order-preserving $f$ with $0 < f(x) < 1$ for all $x \in Q$.
2. (Lattice points) $L_{P_Q}(n) = \operatorname{Op}_Q(n + 1)$ for all integers $n$ at least $0$, and $L_{P_Q^\circ}(n) = \operatorname{Op}^{<}_Q(n - 1)$ for all natural numbers $n$.
3. (**The order polynomial**) There is exactly one polynomial function $\mathbb{R} \to \mathbb{R}$ whose value is $\operatorname{Op}_Q(n)$ at every natural number $n$. It is called the order polynomial of $Q$ and written with the same symbol $\operatorname{Op}_Q$. We have $\operatorname{Op}_Q(x) = \operatorname{ehr}_{P_Q}(x - 1)$ for all real numbers $x$. The degree of $\operatorname{Op}_Q$ is $d$, $\operatorname{Op}_Q(0) = 0$, and its leading coefficient is
   $$
   \operatorname{vol}(P_Q) = \frac{e(Q)}{d!}.
   $$
4. (Reciprocity) For all integers $n$ at least $0$
   $$
   \operatorname{Op}^{<}_Q(n) = (-1)^d \operatorname{Op}_Q(-n).
   $$
:::

## 직관

순서를 지키는 함수를 세는 문제는 격자점을 세는 문제와 같습니다. $Q$의 원소마다 좌표를 하나씩 주면 함수 하나가 점 하나이고, "$x \preceq y$이면 $f(x) \le f(y)$"라는 조건은 좌표 사이의 부등식입니다. 값이 $0$부터 $n$까지인 함수는 $nP_Q$의 격자점입니다. 정수가 $0$부터 $n$까지 $n + 1$개이므로 $\operatorname{Op}_Q$에는 $n$이 아니라 $n + 1$이 들어갑니다. 안쪽에서는 값이 $1$부터 $n - 1$까지이므로 한 칸이 반대로 어긋납니다. 두 어긋남이 상호 법칙에서 서로 지워져 (4)는 깨끗한 꼴이 됩니다.

부피가 $\frac{e(Q)}{d!}$인 까닭은 확률로 읽으면 쉽습니다. 정육면체에서 점을 고르게 하나 뽑으면 좌표의 크기 순서는 $d!$가지가 모두 같은 가능성으로 나옵니다. 그 가운데 $Q$의 순서와 어긋나지 않는 것이 $e(Q)$가지입니다. 증명은 확률을 쓰지 않고, $n$이 클 때 거의 모든 함수가 단사라는 것을 씁니다.

서로 다른 두 원소가 비교 가능한 일이 없는 $Q$에서는 $P_Q$가 정육면체이고, $Q$가 사슬이면 $P_Q$는 단체입니다. 일반의 $P_Q$는 정육면체에 들어 있고, 선형 확장마다 그 순서로 정한 단체를 하나씩 품습니다.

## 증명

:::idea
순서를 지키는 $f$를 $\{x : f(x) \ge t\}$의 지시함수들의 볼록 결합으로 적어 $P_Q$가 격자점들의 볼록 껍질임을 보인다. 상대 내부는 부등식이 모두 엄격한 곳이다. 격자점을 세면 (2)이고, 에르하르트의 정리와 상호 법칙에서 (3)과 (4)가 나온다. 최고차계수는 단사인 것과 단사가 아닌 것을 나누어 센다.
:::

:::hint
$f$의 값을 $t_1 < \cdots < t_k$로 늘어놓고 $t_0 = 0$으로 두면, $f$는 $\{x : f(x) \ge t_i\}$의 지시함수에 $t_i - t_{i-1}$을 곱해 더한 것입니다.
:::

:::hint
단사이고 순서를 지키는 함수 $Q \to \{1, \dots, n\}$은 원소가 $d$개인 상과 선형 확장 하나로 정해집니다.
:::

:::proof
순서를 지킨다는 조건은 $x \prec y$인 모든 $x, y \in Q$에서 $f(x) \le f(y)$라는 것과 같다. 따라서 $t > 0$이 실수이면 $tP_Q$는 순서를 지키고 값이 $0$ 이상 $t$ 이하인 $f$ 전체의 집합이다. $b'$이 다른 전단사이면 $b'$로 만든 다포체는 $b$로 만든 다포체를 좌표의 자리바꿈으로 옮긴 것이다. 이 사상과 그 역사상의 행렬은 성분이 정수이므로, 차원과 격자 다포체라는 것, 세는 함수는 $b$에 상관없다(격자 다포체와 세는 함수의 (3)).

**(1)의 증명.** $D$가 $Q$의 시작 마디일 때 $D$에서 $0$이고 $Q - D$에서 $1$인 함수를 $g_D$라 하자. $x \preceq y$이고 $g_D(x) = 1$이면 $x \notin D$이므로 $y \notin D$이고 $g_D(y) = 1$이다. 따라서 $g_D \in P_Q$이다. $Q$는 유한집합이므로 시작 마디는 유한 개이고, $\emptyset$과 $Q$는 시작 마디이다. $S$를 $g_D$ 전체의 집합이라 하자.

$P_Q = \operatorname{conv} S$를 보인다. $P_Q$는 부등식 $0 \le f(x) \le 1$과 $f(x) - f(y) \le 0$으로 정해진 집합이므로 볼록이고 $S$를 품는다. 따라서 $\operatorname{conv} S \subseteq P_Q$이다([[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (2)의 (ii)). 거꾸로 $f \in P_Q$라 하고 $f$의 서로 다른 값을 $t_1 < \cdots < t_k$로 늘어놓고 $t_0 = 0$으로 둔다. $D_i = \{x \in Q : f(x) < t_i\}$는 시작 마디이다. $y \in D_i$이고 $x \preceq y$이면 $f(x) \le f(y) < t_i$이기 때문이다. $f(x) = t_j$이면 $g_{D_i}(x) = 1$인 것은 정확히 $i \le j$일 때이므로 $\sum_{i=1}^{k} (t_i - t_{i-1})\,g_{D_i}(x) = t_j$이다. $g_Q$는 값이 모두 $0$이므로
$$
f = \sum_{i=1}^{k} (t_i - t_{i-1})\,g_{D_i} + (1 - t_k)\,g_Q
$$
이다. 계수는 모두 $0$ 이상이고 합은 $1$이다. 부분집합의 볼록 껍질의 (3)의 (i)에 의해 $f \in \operatorname{conv} S$이다.

그러므로 $P_Q$는 [[polytope|다포체]]이고, $S$의 점은 좌표가 $0$이거나 $1$인 격자점이므로 격자 다포체와 세는 함수의 (1)의 (i)에 의해 격자 다포체이다. $\operatorname{ext} P_Q \subseteq S$이다([[extreme-point|극점]]의 (5)의 (i)). 거꾸로 $g_D = \frac{1}{2}(f_1 + f_2)$이고 $f_1, f_2 \in P_Q$이면, 좌표마다 $0$ 이상 $1$ 이하인 두 수의 평균이 $0$이거나 $1$이므로 두 수는 같다. 따라서 $f_1 = f_2$이고 $g_D \in \operatorname{ext} P_Q$이다(극점의 (1)의 (b)).

$P_Q$를 정하는 부등식 $-f(x) \le 0$, $f(x) \le 1$($x \in Q$)과 $f(x) - f(y) \le 0$($x \prec y$)을 늘어놓는다. $Q$의 선형 확장 $\sigma$를 하나 잡고($Q$의 선형 확장은 있다. 선형 확장의 (1)) $f(x) = \frac{\sigma^{-1}(x)}{d + 1}$로 두면, $x \prec y$일 때 $\sigma^{-1}(x) < \sigma^{-1}(y)$이므로 $f \in P_Q$이고 모든 부등식이 엄격하다. 따라서 $P_Q$ 전체에서 등호인 부등식은 없다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (6)을 면 $P_Q$에 쓰면 $\dim P_Q = d$이고, [[relative-interior-of-a-polytope|상대 내부]]의 (1)에 의해 $\operatorname{relint} P_Q$는 모든 부등식이 엄격한 점 전체의 집합이다.

**(2)의 증명.** $n$이 자연수이면 $nP_Q$의 격자점은 순서를 지키는 함수 $Q \to \{0, 1, \dots, n\}$이다. 값마다 $1$을 더하는 것은 이런 함수 전체에서 순서를 지키는 함수 $Q \to \{1, \dots, n + 1\}$ 전체로의 전단사이다. $n = 0$이면 $L_{P_Q}(0) = 1 = \operatorname{Op}_Q(1)$이다. $\operatorname{relint}(nP_Q) = n \operatorname{relint} P_Q$이므로(격자 다포체와 세는 함수의 (2)) $\operatorname{relint}(nP_Q)$의 격자점은 엄격하게 순서를 지키고 모든 값이 $1$ 이상 $n - 1$ 이하인 정수인 함수이다. $n \ge 2$이면 그 개수는 $\operatorname{Op}^{<}_Q(n - 1)$이고, $n = 1$이면 그런 정수가 없고 $Q \ne \emptyset$이므로 $0 = \operatorname{Op}^{<}_Q(0)$이다.

**(3)의 증명.** $\operatorname{ehr}_{P_Q}(x) = \sum_{k=0}^{d} c_k x^k$라 하면 에르하르트의 정리의 (4)에 의해 $c_d \ne 0$이다. $x$에서의 값이 $\operatorname{ehr}_{P_Q}(x - 1) = \sum_{k=0}^{d} c_k (x - 1)^k$인 함수는 다항함수이고, [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (8)과 (6)에 의해 차수가 $d$이고 최고차계수가 $c_d$이다. (2)에 의해 자연수 $n$에서 그 값은 $L_{P_Q}(n - 1) = \operatorname{Op}_Q(n)$이다. 모든 자연수에서 값이 같은 두 다항함수는 같으므로(같은 항목의 (7)의 (ii)) 이런 다항함수는 하나뿐이다. $\operatorname{Op}_Q(0) = \operatorname{ehr}_{P_Q}(-1)$은 [[ehrhart-macdonald-reciprocity|에르하르트–맥도널드 상호 법칙]]의 (2)에 의해 $(-1)^d L_{P_Q^\circ}(1) = (-1)^d \operatorname{Op}^{<}_Q(0) = 0$이다.

$\dim P_Q = d$이므로 [[counting-and-volume|격자점의 개수와 부피]]의 (3)에 의해 $c_d = \operatorname{vol}(P_Q)$이다. 남은 것은 $c_d = \frac{e(Q)}{d!}$이다.

$n$이 $d$ 이상인 자연수라 하자. 단사이고 순서를 지키는 함수 $f : Q \to \{1, \dots, n\}$의 상 $A$는 원소가 $d$개이다. $A$의 원소를 $a_1 < \cdots < a_d$로 늘어놓고 $f(\sigma(i)) = a_i$로 전단사 $\sigma : \{1, \dots, d\} \to Q$를 정한다. $\sigma(i) \prec \sigma(j)$이면 $f$가 순서를 지키고 단사이므로 $a_i < a_j$, 곧 $i < j$이다. 따라서 $\sigma$는 선형 확장이다. 거꾸로 원소가 $d$개인 $A \subseteq \{1, \dots, n\}$과 선형 확장 $\sigma$에서 같은 식으로 $f$를 정하면, $x \prec y$일 때 $\sigma^{-1}(x) < \sigma^{-1}(y)$이므로 $f$는 순서를 지키고 단사이며 상이 $A$이다. 두 대응은 서로 거꾸로이다. 따라서 단사인 것은 $e(Q)\,C(n, d)$개이다. $C(n, d)$는 [[binomial-coefficient|이항계수]]이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)).

단사가 아닌 함수 $Q \to \{1, \dots, n\}$에는 값이 같은 서로 다른 두 원소가 있다. 원소가 $2$개인 부분집합 $\{x, y\} \subseteq Q$는 $C(d, 2)$개이고, $f(x) = f(y)$인 함수는 $x$를 뺀 $d - 1$개의 원소에서의 값으로 정해지므로 $n^{d-1}$개이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)). 따라서
$$
\begin{aligned}
0 &\le \operatorname{Op}_Q(n) - e(Q)\,C(n, d) \\
&\le C(d, 2)\,n^{d-1}
\end{aligned}
$$
이다.

[[ehrhart-examples|에르하르트 다항식의 예]]의 (2)에 의해 표준 단체 $\Delta_d$의 h\*-벡터는 $(1, 0, \dots, 0)$이고 $L_{\Delta_d}(n - d) = C(n, d)$이다. 에르하르트의 정리의 (4)에 의해 $\operatorname{ehr}_{\Delta_d}$의 차수는 $d$이고 최고차계수는 $\frac{1}{d!}$이다. $x$에서의 값이 $\operatorname{Op}_Q(x) - e(Q)\operatorname{ehr}_{\Delta_d}(x - d)$인 함수를 $r$이라 하자. 위에서와 같이 $r$은 차수가 $d$보다 큰 항이 없는 다항함수이고, $x^d$의 계수는 $c_d - \frac{e(Q)}{d!}$이다. $n \ge d$이면 $r(n) = \operatorname{Op}_Q(n) - e(Q)\,C(n, d)$이므로
$$
0 \le \frac{r(n)}{n^d} \le \frac{C(d, 2)}{n}
$$
이다. $r(x) = \sum_{k=0}^{d} r_k x^k$로 쓰면 $\frac{r(n)}{n^d} = r_d + \sum_{k=0}^{d-1} r_k \bigl(\frac{1}{n}\bigr)^{d-k}$이고, $\frac{1}{n}$은 $0$으로 수렴하므로([[archimedean-property|아르키메데스 성질]]의 (3)) [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $r_d$로 수렴한다. 오른쪽의 $\frac{C(d, 2)}{n}$은 $0$으로 수렴한다. [[limits-preserve-inequalities|극한과 부등식]]의 (2)에 의해 $0 \le r_d \le 0$이고, $c_d = \frac{e(Q)}{d!}$이다.

**(4)의 증명.** $n \ge 0$이면 $n + 1$은 자연수이므로 (2), 상호 법칙의 (2), (3)에 의해
$$
\begin{aligned}
\operatorname{Op}^{<}_Q(n) &= L_{P_Q^\circ}(n + 1) \\
&= (-1)^d \operatorname{ehr}_{P_Q}(-n - 1) \\
&= (-1)^d \operatorname{Op}_Q(-n)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[사슬과 반사슬]
$Q$가 원소 $d$개의 사슬이면 순서를 지키는 함수는 $1 \le a_1 \le \cdots \le a_d \le n$인 정수의 열이고, 엄격한 것은 $1 \le a_1 < \cdots < a_d \le n$인 열입니다. 따라서 $\operatorname{Op}_Q(n) = C(n + d - 1, d)$이고([[number-of-multisets|중복집합의 개수]]의 (3)) $\operatorname{Op}^{<}_Q(n) = C(n, d)$입니다. $e(Q) = 1$이고 최고차계수는 $\tfrac{1}{d!}$입니다.

어느 서로 다른 두 원소도 비교 가능하지 않으면 모든 함수가 순서를 지키고, 엄격하게도 지킵니다. $\operatorname{Op}_Q(n) = \operatorname{Op}^{<}_Q(n) = n^d$이고 (4)는 $n^d = (-1)^d(-n)^d$입니다. 전단사 $\{1, \dots, d\} \to Q$가 모두 선형 확장이므로 $e(Q) = d!$이고([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)) 최고차계수는 $1$입니다. $d = 1$이면 두 경우가 겹치고 $\operatorname{Op}_Q(n) = n$입니다.
:::

:::example[아래에 하나, 위에 둘]
$Q = \{u, v, w\}$이고 $u \prec v$, $u \prec w$이며 $v$와 $w$는 비교 가능하지 않다고 합시다. $f(u) = a$이면 $f(v)$와 $f(w)$는 저마다 $n - a + 1$가지이므로
$$
\begin{aligned}
\operatorname{Op}_Q(n) &= \sum_{a=1}^{n} (n - a + 1)^2 \\
&= \frac{n(n + 1)(2n + 1)}{6}
\end{aligned}
$$
입니다. 선형 확장은 $u, v, w$와 $u, w, v$의 두 개이고 최고차계수는 $\tfrac{2}{3!} = \tfrac{1}{3}$입니다. (4)에서 $\operatorname{Op}^{<}_Q(n) = -\operatorname{Op}_Q(-n) = \tfrac{(n - 1)n(2n - 1)}{6}$입니다. 제곱수를 $n - 1$까지 더한 값이고, 직접 세어도 같습니다. $P_Q$의 꼭짓점은 $L_{P_Q}(1) = \operatorname{Op}_Q(2) = 5$개입니다.
:::

:::counterexample[한 칸 어긋난 식]
$L_{P_Q}(n) = \operatorname{Op}_Q(n)$은 성립하지 않습니다. $Q$가 원소 하나이면 $P_Q = [0, 1]$이고 $nP_Q$의 격자점은 $n + 1$개이지만 $\operatorname{Op}_Q(n) = n$입니다. 상호 법칙도 $\operatorname{ehr}$로 적을 때와 $\operatorname{Op}$로 적을 때 안쪽을 세는 함수의 자리가 다릅니다. $\operatorname{ehr}_{P_Q}(-n)$은 부호를 빼면 $\operatorname{Op}^{<}_Q(n - 1)$입니다.
:::

## 확인 질문

:::check[음의 정수에서의 근]
$Q$에 $x_1 \prec x_2 \prec \cdots \prec x_h$인 원소들이 있습니다. $\operatorname{Op}_Q(-n) = 0$인 $0$ 이상의 정수 $n$을 $h$개 찾아보세요.

---

$n < h$이면 $f(x_1) < \cdots < f(x_h)$인 값을 $\{1, \dots, n\}$에서 고를 수 없으므로 $\operatorname{Op}^{<}_Q(n) = 0$입니다. (4)에 의해 $n = 0, 1, \dots, h - 1$에서 $\operatorname{Op}_Q(-n) = 0$입니다. $Q$가 원소 $d$개의 사슬이면 이것이 근 전부이고, $\operatorname{Op}_Q$는 $\tfrac{1}{d!}x(x + 1) \cdots (x + d - 1)$입니다.
:::

:::check[값이 하나 또는 둘인 함수]
$\operatorname{Op}_Q(1)$과 $\operatorname{Op}_Q(2)$는 $Q$의 무엇을 셉니까?

---

값이 하나뿐인 함수는 언제나 하나이므로 $\operatorname{Op}_Q(1) = 1$입니다. 순서를 지키는 함수 $f : Q \to \{1, 2\}$는 $\{x : f(x) = 1\}$로 정해지고, 이 집합은 시작 마디입니다. 거꾸로 시작 마디마다 그런 함수가 하나 있으므로 $\operatorname{Op}_Q(2)$는 $Q$의 시작 마디의 개수입니다. (1)에 의해 $P_Q$의 꼭짓점의 개수와도 같습니다.
:::
