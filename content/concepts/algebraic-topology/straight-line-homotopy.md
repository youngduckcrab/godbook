---
title: 직선 호모토피
title_en: Straight-Line Homotopy
aliases: [straight-line homotopy, 선형 호모토피, linear homotopy]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 복소평면이나 실수의 부분집합 S 로 가는 두 연속함수 f, g 에 대하여, 모든 점과 시각에서 (1 − t)f(x) + t g(x) 가 S 에 머물면 이 식이 f 에서 g 로의 호모토피라는 정리. 실수에서는 사이의 점을 모두 갖는 집합이면 이 조건이 저절로 성립하고, f 와 g 의 값이 같은 점은 호모토피 동안 움직이지 않는다.
requires: [set, subset, function, function-composition, recursion-theorem, real-number-arithmetic, order-properties-of-reals, interval, ring, ring-basic-properties, complex-number, complex-field, continuity-of-complex-operations, complex-plane-as-metric-space, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, standard-topology-on-reals, product-topology, maps-into-a-product, max-metric-and-product-topology, continuous-path, homotopy-of-maps, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, star-shaped-open-set]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Example euclidean-path-homotopy 와 그 뒤의 반원 예 (content/homotopy.tex:51–72)"
    checked: original
    note: "출처 Example euclidean-path-homotopy(homotopy.tex:51–62)는 연속 f, g : X → ℝⁿ 에 대하여 F(x, t) = (1 − t)f(x) + tg(x) 가 f 에서 g 로의 호모토피라고 적고, 증명은 적지 않는다. (1)은 공역을 ℂ 의 부분집합 S 로, (2)는 ℝ 의 부분집합 S 로 바꾸고 식의 값이 S 에 머문다는 조건을 둔 것이며, 연속을 복소수 연산과 실수 연산의 연속으로 증명한다. 그 뒤의 예(63–72)는 (0, 1) 에서 (0, −1) 로 가는 두 반원 경로에 이 식을 쓰면 F(1/2, 1/2) = (0, 0) 이어서 ℝ² − {(0, 0)} 안의 호모토피가 되지 않는다고 적는다. 반례 '한 점을 뺀 평면에서 직선이 원점을 지나는 경우'는 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Cauchy's Theorem 절의 Example exam_homotopy, source/sec_cauchythm.ptx:43–68; 4장 연습문제 ex_checkhomotopyexample, source/exercises-chap4.ptx:558–566; 4장 연습문제 C-contractible, source/exercises-chap4.ptx:612–626"
    checked: original
    note: "출처 Example exam_homotopy 는 단위원과 꼭짓점이 ±3 ± 3i 인 정사각형 경로 사이에 h(t, s) = (1 − s)e^{2πit} + 3s × (정사각형의 식) 을 두고, 모든 t, s 에서 h(t, s) ≠ 0 이라고 적어 ℂ − {0} 안의 호모토피라고 한다(이것이 호모토피라는 확인은 연습문제 ex_checkhomotopyexample, exercises-chap4.ptx:558–566 로 둔다). 값이 S = ℂ − {0} 에 머문다는 이 조건이 (1)의 조건이다. 연습문제 C-contractible 은 닫힌 경로가 ℂ 안에서 상수로 줄어든다는 것과 두 닫힌 경로가 ℂ 안에서 호모토픽이라는 것을 묻고, 예 'ℂ 로 가는 연속함수'와 같은 발상이다. 출처의 호모토피는 닫힌 경로 사이의 것(모든 s 에서 h(0, s) = h(1, s))이다."
  - ref: fuglede-basic-topology
    loc: "Exercises 의 Set #4, 4.3 (content/exercises.tex:145)"
    checked: original
    note: "연습문제 4.3 은 ℝⁿ 의 별 모양 부분집합이 단일연결임을 보이라고 한다. 예 '별 모양 열린집합 안에서 한 점으로 줄이기'는 별 모양의 점 a 로 가는 선분을 따라 줄이는 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
호모토피, 호모토픽, 영호모토픽은 [[homotopy-of-maps]]의 것이다. 복소수 전체 $\mathbb{C}$와 그 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]와 그 거리위상을 준다. $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을 준다. $\mathbb{C}$와 $\mathbb{R}$의 부분집합, 그리고 닫힌구간 $[0, 1]$([[interval]])에는 부분공간 위상([[subspace-topology]])을 주고, $X \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 아래에서 $X$는 위상공간이다.

1. (복소평면의 부분집합) $S \subseteq \mathbb{C}$이고 $f, g : X \to S$가 연속이며, $X$의 모든 점 $x$와 모든 $t \in [0, 1]$에서
   $$
   (1 - t) f(x) + t\, g(x) \in S
   $$
   라 하자. 여기서 실수 $1 - t$와 $t$는 복소수 $\iota(1 - t)$와 $\iota(t)$로 읽는다. 그러면 $(x, t)$에서의 값이 $(1 - t) f(x) + t\, g(x)$인 함수 $F : X \times [0, 1] \to S$는 $f$에서 $g$로의 호모토피이다. 이 $F$를 $f$에서 $g$로의 **직선 호모토피**(straight-line homotopy)라 한다. $S = \mathbb{C}$이면 이 조건은 늘 성립하므로, $X$에서 $\mathbb{C}$로의 두 연속함수는 언제나 호모토픽이다.
2. (실수의 부분집합) $S \subseteq \mathbb{R}$이고 $f, g : X \to S$가 연속이며, $X$의 모든 점 $x$와 모든 $t \in [0, 1]$에서 $(1 - t) f(x) + t\, g(x) \in S$라 하자. 그러면 $(x, t)$에서의 값이 $(1 - t) f(x) + t\, g(x)$인 함수 $F : X \times [0, 1] \to S$는 $f$에서 $g$로의 호모토피이다. 이 $F$도 $f$에서 $g$로의 **직선 호모토피**라 한다. 또 $S$가 다음 조건
   - $u$, $w$가 $S$의 원소이고 $y$가 실수이며 $u < y < w$이면 $y \in S$이다

   를 만족하면, $a$, $b \in S$이고 $t \in [0, 1]$일 때 늘 $(1 - t)a + tb \in S$이다. 따라서 이때는 앞의 조건이 저절로 성립하고, $X$에서 $S$로의 두 연속함수는 언제나 호모토픽이다. 모든 구간, 특히 $[0, 1]$과 $\mathbb{R}$, 그리고 공집합과 한 점 집합이 이 조건을 만족한다.
3. (움직이지 않는 점) (1)이나 (2)의 직선 호모토피 $F$와 $X$의 점 $x$에 대하여 $f(x) = g(x)$이면 모든 $t \in [0, 1]$에서 $F(x, t) = f(x)$이다.
:::

:::english
Homotopies, "homotopic" and "null-homotopic" are as in the entry on homotopies of continuous maps. The set $\mathbb{C}$ of complex numbers with its operations, the function $\iota$ sending real numbers to complex numbers, and the convention for writing real numbers in places of complex numbers are as in the entry on the field of complex numbers, and $\mathbb{C}$ carries the metric of the complex plane and its metric topology. $\mathbb{R}$ carries the usual topology. Subsets of $\mathbb{C}$ and $\mathbb{R}$, and the closed interval $[0, 1]$, carry the subspace topology, and $X \times [0, 1]$ carries the product topology. Below, $X$ is a topological space.

1. (Subsets of the complex plane) Let $S \subseteq \mathbb{C}$, let $f, g : X \to S$ be continuous, and suppose that for every point $x$ of $X$ and every $t \in [0, 1]$
   $$
   (1 - t) f(x) + t\, g(x) \in S,
   $$
   where the real numbers $1 - t$ and $t$ are read as the complex numbers $\iota(1 - t)$ and $\iota(t)$. Then the function $F : X \times [0, 1] \to S$ whose value at $(x, t)$ is $(1 - t) f(x) + t\, g(x)$ is a homotopy from $f$ to $g$. This $F$ is called the **straight-line homotopy** from $f$ to $g$. If $S = \mathbb{C}$ the condition always holds, so any two continuous functions from $X$ to $\mathbb{C}$ are homotopic.
2. (Subsets of the reals) Let $S \subseteq \mathbb{R}$, let $f, g : X \to S$ be continuous, and suppose $(1 - t) f(x) + t\, g(x) \in S$ for every point $x$ of $X$ and every $t \in [0, 1]$. Then the function $F : X \times [0, 1] \to S$ whose value at $(x, t)$ is $(1 - t) f(x) + t\, g(x)$ is a homotopy from $f$ to $g$. This $F$ is also called the **straight-line homotopy** from $f$ to $g$. Moreover, if $S$ satisfies the condition
   - if $u$, $w$ are elements of $S$, $y$ is a real number and $u < y < w$, then $y \in S$,

   then $(1 - t)a + tb \in S$ whenever $a$, $b \in S$ and $t \in [0, 1]$. Hence in this case the condition above holds automatically, and any two continuous functions from $X$ to $S$ are homotopic. Every interval, in particular $[0, 1]$ and $\mathbb{R}$, as well as the empty set and one-point sets, satisfy this condition.
3. (Points that do not move) For a straight-line homotopy $F$ as in (1) or (2) and a point $x$ of $X$, if $f(x) = g(x)$ then $F(x, t) = f(x)$ for every $t \in [0, 1]$.
:::

## 직관

$f(x)$와 $g(x)$를 잇는 선분을 생각하면, $(1 - t) f(x) + t\, g(x)$는 시각 $t$에 그 선분 위에서 $f(x)$로부터 거리의 비율 $t$만큼 간 점입니다. 직선 호모토피는 모든 점 $x$를 동시에 이 선분을 따라 같은 비율로 옮겨 $f$를 $g$로 바꿉니다. 식이 덧셈과 곱셈만으로 이루어져 있어 연속인 것은 거의 저절로입니다.

이 방법이 막히는 곳은 공역입니다. 선분이 $S$를 벗어나면 이 식은 $S$로 가는 함수가 아닙니다. 그래서 (1)과 (2)는 "선분이 $S$ 안에 머문다"는 조건을 둡니다. $\mathbb{C}$ 전체나 구간처럼 선분을 늘 품는 집합에서는 조건이 저절로 성립하므로, 그런 공역으로 가는 연속함수끼리는 모두 호모토픽입니다. 거꾸로 원점을 뺀 평면처럼 구멍이 있는 공역에서는 선분이 구멍을 지날 수 있고, 그때는 다른 방법을 찾아야 합니다(반례).

(3)은 $f$와 $g$가 이미 같은 값을 주는 점은 선분의 길이가 $0$이어서 움직이지 않는다는 것입니다. 연속 경로의 시작점과 끝점을 붙잡아 둔 채 바꾸는 경로 호모토피에서 이 사실이 쓰입니다.

## 증명

:::idea
직선 호모토피의 식을 사영과 상수, $\iota$, 그리고 복소수(또는 실수)의 합과 곱으로 짜 맞추면 연속함수가 되고, 값이 $S$에 머무르므로 공역을 $S$로 줄일 수 있다.
:::

:::proof
아래에서 "곱으로 가는 함수 (1)의 (i)"처럼 쓴 것은 [[maps-into-a-product]]의 번호이고, "복소수 연산 (3)"처럼 쓴 것은 [[continuity-of-complex-operations]]의 번호이며, "부분공간 연속 (3)의 (i)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호, "순서 (1)의 (ii)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이다. 식으로 정한 함수가 함수라는 것은 [[recursion-theorem|재귀 정리]]의 (1)에 의한다. 연속함수의 합성이 연속이라는 것은 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)이다.

**준비.** $\pi_X : X \times [0, 1] \to X$와 $\pi_I : X \times [0, 1] \to [0, 1]$을 사영이라 하면 곱으로 가는 함수 (1)의 (i)에 의해 둘은 연속이다. $e : [0, 1] \to \mathbb{R}$을 포함함수라 하면 부분공간 연속 (1)의 (i)에 의해 $e$는 연속이므로 $e \circ \pi_I : X \times [0, 1] \to \mathbb{R}$, 곧 $(x, t)$를 실수 $t$로 보내는 함수는 연속이다.

**(1).** $j : S \to \mathbb{C}$를 포함함수라 하면 부분공간 연속 (1)의 (i)에 의해 연속이다. 따라서 $p = j \circ f \circ \pi_X$와 $q = j \circ g \circ \pi_X$는 $X \times [0, 1]$에서 $\mathbb{C}$로의 연속함수이고, $(x, t)$에서의 값은 $f(x)$, $g(x)$이다. 복소수 연산 (2)에 의해 $\iota : \mathbb{R} \to \mathbb{C}$는 연속이므로 $\tau = \iota \circ e \circ \pi_I$는 연속이고 $(x, t)$에서의 값은 $\iota(t)$이다. 복소수 연산 (2)에 의해 모든 값이 $1$인 상수함수 $c_1 : X \times [0, 1] \to \mathbb{C}$는 연속이다. 복소수 연산 (3)에 의해
$$
(c_1 - \tau)\, p + \tau\, q
$$
는 $X \times [0, 1]$에서 $\mathbb{C}$로의 연속함수이다. [[complex-field]]의 (2)의 (i)에 의해 $1 - \iota(t) = \iota(1) - \iota(t) = \iota(1 - t)$이므로, 이 함수의 $(x, t)$에서의 값은 $\iota(1 - t) f(x) + \iota(t) g(x)$, 곧 $F(x, t)$이다. 가정에 의해 이 값은 모두 $S$에 속하므로 부분공간 연속 (3)의 (i)에 의해 $F : X \times [0, 1] \to S$는 연속이다.

끝점. [[real-number-arithmetic]]에 의해 $1 - 0 = 1$이고 $1 - 1 = 0$이며, [[complex-field]]의 (2)의 (i)에 의해 $\iota(0) = 0$, $\iota(1) = 1$이다. [[complex-field]]의 (1)에 의해 $\mathbb{C}$는 체이고 특히 단위원 $1$을 갖는 [[ring|환]]이므로, [[ring-basic-properties|환의 기본 성질]]의 (1)과 단위원의 성질에 의해 $F(x, 0) = 1 \cdot f(x) + 0 \cdot g(x) = f(x)$이고 $F(x, 1) = 0 \cdot f(x) + 1 \cdot g(x) = g(x)$이다. 따라서 $F$는 $f$에서 $g$로의 호모토피이다. $S = \mathbb{C}$이면 모든 값이 $\mathbb{C}$에 속하므로 조건은 늘 성립한다.

**(2).** 앞부분. $\mathbb{R}$로의 포함함수를 $j' : S \to \mathbb{R}$이라 하면 부분공간 연속 (1)의 (i)에 의해 연속이므로 $p' = j' \circ f \circ \pi_X$와 $q' = j' \circ g \circ \pi_X$는 $X \times [0, 1]$에서 $\mathbb{R}$로의 연속함수이다. [[continuous-map]]의 (2)에 의해 값이 $1$인 상수함수와 값이 $-1$인 상수함수 $X \times [0, 1] \to \mathbb{R}$은 연속이다. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)에 의해 실숫값 연속함수의 합과 곱은 연속이므로, $(x, t)$에서의 값이 $1 + (-1)t = 1 - t$인 함수가 연속이고, 다시 같은 (3)에 의해 값이 $(1 - t) f(x) + t\, g(x)$인 함수 $X \times [0, 1] \to \mathbb{R}$이 연속이다. 가정에 의해 값이 모두 $S$에 속하므로 부분공간 연속 (3)의 (i)에 의해 $F : X \times [0, 1] \to S$는 연속이다. [[real-number-arithmetic]]에 의해 $F(x, 0) = 1 \cdot f(x) + 0 \cdot g(x) = f(x)$이고 $F(x, 1) = g(x)$이다.

뒷부분. $S$가 진술의 조건을 만족하고 $a$, $b \in S$, $t \in [0, 1]$이라 하자. $c = (1 - t)a + tb$로 두면 [[real-number-arithmetic]]에 의해 $c = a + t(b - a) = b + (1 - t)(a - b)$이다. $0 \le t \le 1$이므로 순서 (3)의 (i)과 (2)의 (ii)에 의해 $0 \le 1 - t \le 1$이다.

- $a \le b$인 경우. 순서 (3)의 (i)에 의해 $0 \le b - a$이고, 순서 (4)의 (iii)에 의해 $0 = 0 \cdot (b - a) \le t(b - a) \le 1 \cdot (b - a) = b - a$이다. 순서 (2)의 (ii)로 양변에 $a$를 더하면 $a \le c \le b$이다.
- $b \le a$인 경우. 같은 방식으로 $0 \le (1 - t)(a - b) \le a - b$이고 $b \le c \le a$이다.

순서 (1)의 (iv)에 의해 두 경우 가운데 하나는 성립한다. $c = a$이거나 $c = b$이면 $c \in S$이다. 그렇지 않다고 하자. $a \le b$인 경우 $a \le c$이고 $c \ne a$이다. $a < c$가 아니면 순서 (1)의 (iii)에 의해 $c \le a$이고 순서 (1)의 (ii)에 의해 $c = a$가 되어 모순이므로 $a < c$이다. 같은 방식으로 $c < b$이다. 진술의 조건에 의해 $c \in S$이다. $b \le a$인 경우도 $a$와 $b$를 바꾸어 같다. 따라서 이 조건 아래에서 앞부분의 조건이 성립한다.

이 조건을 만족하는 집합. 구간은 [[interval]]의 정의 (ii)에 의해 이 조건을 만족하고, [[interval]]의 (1)과 (2)에 의해 $[0, 1]$과 $\mathbb{R}$은 구간이다. 공집합은 원소가 없어 따질 $u$, $w$가 없다. $S = \{r\}$이면 $u$, $w \in S$에서 $u = w = r$이다. $u < y < w$인 실수 $y$가 있다면 순서 (1)의 (v)에 의해 $r < r$이고, 순서 (1)의 (i)에 의해 $r \ne r$이 되어 모순이므로 그런 $y$가 없다. 따라서 조건은 따질 경우 없이 성립한다.

**(3).** $f(x) = g(x)$이면 (1)의 경우 $\mathbb{C}$에서의 분배법칙([[ring|환]]의 조건)과 [[complex-field]]의 (2)에 의해
$$
\begin{aligned}
F(x, t) &= \iota(1 - t) f(x) + \iota(t) f(x) \\
&= \iota\bigl((1 - t) + t\bigr) f(x) \\
&= \iota(1) f(x) = f(x)
\end{aligned}
$$
이다. (2)의 경우 [[real-number-arithmetic]]의 분배법칙으로 같은 계산을 실수에서 한다.
:::

## 예시와 반례

:::example[ℂ 로 가는 연속함수]
$f, g : X \to \mathbb{C}$가 연속이면 (1)에 의해 $f$는 $g$와 호모토픽이다. 특히 $g$를 값이 $0$인 상수함수로 잡으면 $X$에서 $\mathbb{C}$로의 모든 연속함수는 영호모토픽이다. 예컨대 항등함수 $i_{\mathbb{C}} : \mathbb{C} \to \mathbb{C}$에서 상수함수 $0$으로의 직선 호모토피는 $F(z, t) = (1 - t)z$이고, 시각 $t$의 장면은 평면 전체를 $1 - t$배로 줄이는 함수이다.
:::

:::example[별 모양 열린집합 안에서 한 점으로 줄이기]
$G$가 점 $p$에 대해 별 모양인 열린집합([[star-shaped-open-set|별 모양 열린집합]])이고 $f : X \to G$가 연속이라 하자. $g : X \to G$를 값이 $p$인 상수함수로 두면, $x \in X$와 $t \in [0, 1]$에서
$$
\begin{aligned}
&(1 - t) f(x) + t p \\
&\quad = p + (1 - t)\bigl(f(x) - p\bigr)
\end{aligned}
$$
이고 $0 \le 1 - t \le 1$이므로 별 모양의 정의에 의해 이 값은 $G$에 속한다. 따라서 (1)에 의해 $f$는 $G$ 안에서 영호모토픽이다. [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해 열린 공 $B(a, r)$은 $a$에 대해 별 모양이므로, $B(a, r)$로 가는 모든 연속함수는 $B(a, r)$ 안에서 값이 $a$인 상수함수와 호모토픽이다.
:::

:::example[닫힌구간 위의 항등함수와 상수함수]
$X = S = [0, 1]$이고 $f$를 항등함수, $g$를 값이 $0$인 상수함수라 하자. (2)에 의해 $F(s, t) = (1 - t)s$는 $[0, 1]$ 안의 호모토피이다. $[0, 1]$은 구간이므로 이 식의 값이 $[0, 1]$에 머무는지를 따로 확인할 필요가 없다. $f(0) = g(0) = 0$이므로 (3)에 의해 점 $0$은 움직이지 않는다: 모든 $t$에서 $F(0, t) = 0$이다.
:::

:::counterexample[한 점을 뺀 평면에서 직선이 원점을 지나는 경우]
$S = \mathbb{C} - \{0\}$이고 $X = \{p\}$이며 $f(p) = 1$, $g(p) = -1$이라 하자. $t = \tfrac{1}{2}$에서 $(1 - t) f(p) + t\, g(p) = \tfrac{1}{2} - \tfrac{1}{2} = 0 \notin S$이므로 (1)의 조건이 성립하지 않고, 직선 호모토피의 식은 $S$로 가는 함수가 아니다.

그래도 $f$는 $S$ 안에서 $g$와 호모토픽이다. $1$에서 $i$로, $i$에서 $-1$로 두 번 나누어 가면 된다. $f$와 값이 $i$인 상수함수 $h$에 (1)을 쓰면 $(1 - t) \cdot 1 + t i = (1 - t, t)$이고, $1 - t$와 $t$가 함께 $0$일 수 없으므로 이 값은 $0$이 아니다. 따라서 $f$는 $S$ 안에서 $h$와 호모토픽이다. 같은 방식으로 $(1 - t) i + t \cdot (-1) = (-t, 1 - t) \ne 0$이므로 $h$는 $g$와 호모토픽이다. [[homotopy-of-maps]]의 (6)에 의해 $1$에서 $i$로 가는 $S$의 연속 경로와 $i$에서 $-1$로 가는 $S$의 연속 경로가 있고, [[continuous-path]]의 (3)으로 둘을 이으면 $1$에서 $-1$로 가는 $S$의 연속 경로가 된다. 다시 [[homotopy-of-maps]]의 (6)에 의해 $f$는 $g$와 호모토픽이다. 직선 호모토피가 쓸 수 없다는 것은 호모토픽이 아니라는 뜻이 아니다.
:::

## 확인 질문

:::check[$[0, 1]$에서 $[0, 1]$로의 두 함수 $f(s) = s$와 $g(s) = s^2$ 사이의 직선 호모토피에서 움직이지 않는 점은 어디인가?]
$F(s, t) = (1 - t)s + t s^2$이다. $f(s) = g(s)$인 것은 $s = s^2$, 곧 $s(1 - s) = 0$일 때이므로 $s = 0$과 $s = 1$이고, (3)에 의해 이 두 점은 움직이지 않는다: $F(0, t) = 0$, $F(1, t) = 1$이다. 다른 점 $s$에서는 $s^2 \ne s$이므로 $t$에 따라 값이 바뀐다. $F$의 값이 $[0, 1]$에 머무는 것은 $[0, 1]$이 구간이므로 (2)에 의해 저절로 성립한다.
:::

:::check[닫힌 원판 $C(0, 1)$에서 항등함수 $f(z) = z$와 켤레 $g(z) = \overline{z}$ 사이에 $C(0, 1)$ 안의 직선 호모토피가 있는가? 움직이지 않는 점은?]
있다. $|z| \le 1$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]과 [[modulus-of-complex-number|복소수의 절댓값]]의 성질($|\overline{z}| = |z|$, 실수 $x$에 대하여 $|xz| = |x|\,|z|$)에 의해
$$
\begin{aligned}
&|(1 - t) z + t \overline{z}| \\
&\quad \le (1 - t)|z| + t|\overline{z}| \\
&\quad = |z| \le 1
\end{aligned}
$$
이므로 (1)의 조건이 성립한다. 움직이지 않는 점은 $z = \overline{z}$인 점, 곧 허수부가 $0$인 점이다.
:::
