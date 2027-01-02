---
title: VC 차원의 예
title_en: Examples of VC Dimension
aliases: [문턱값 분류기, 구간의 VC 차원, 직사각형의 VC 차원, thresholds, intervals, axis-parallel rectangles, sine classifiers]
kind: proposition
field: combinatorics
msc: ["05D05", "68Q32"]
level: undergrad
summary: 문턱값으로 정해지는 함수의 VC 차원은 1, 닫힌구간은 2, 평면에서 축에 평행한 직사각형은 4 이다. 무한집합의 유한 부분집합 전체의 VC 차원은 ∞ 이고, 실수 하나로 정해지는 사인 분류기도 VC 차원이 ∞ 이다. 모두 부서지는 집합을 들고 더 큰 집합이 부서지지 않는 까닭을 밝혀 증명한다.
requires: [shattering-and-growth-function, vc-dimension, real-function-space, binomial-coefficient, sauer-shelah-lemma, number-of-subsets-of-given-size, standard-basis, infinite-subsets-of-naturals, periodicity-of-trigonometric-functions, definition-of-pi]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.10, 문턱값의 예, p. 75; 3.11 VC dimension, 구간의 예, p. 76, 직사각형과 사인의 예, p. 77"
    checked: original
    note: "문턱값으로 정해지는 함수의 성장함수가 n + 1 이라는 것과, 구간의 성장함수가 C(n + 1, 2) + 1 이고 VC 차원이 2 라는 것을 적는다. 평면의 직사각형의 VC 차원이 4 라는 것은 확인할 수 있다고만 적고, {x ↦ I[sin(θx) ≥ 0]} 의 VC 차원이 ∞ 라는 것도 증명 없이 적는다. 이 항목은 둘을 증명하고, 사인에서는 부등호를 > 로 쓴다. (5)의 점과 θ 는 이 항목에서 고른 것이다. 직사각형의 예만 보면 모수의 개수가 VC 차원이라고 여기기 쉽지만 사인의 예가 그렇지 않음을 보인다는 설명도 p. 77 에 있다."
  - ref: shashua-introduction-to-machine-learning
    loc: "8.1 The VC Dimension, 구간과 직사각형의 예, pp. 83–84, 구간의 유한 합집합과 사인의 예, pp. 84–85"
    checked: original
    note: "구간의 예는 (+, −, +) 표시가 나올 수 없음을, 직사각형의 예는 점 다섯 개 가운데 맨 왼쪽·오른쪽·위·아래가 아닌 점을 쓴다. 이 항목의 (2), (3)의 위쪽 한계도 같은 생각이다. 출처는 이 예들을 엄밀한 증명이 아니라 설명으로 적는다고 밝힌다. 사인의 예는 위상을 함께 바꾸는 두 모수의 가설류이다. 점 네 개의 배치가 모두 부서지는 것은 아니라는 말이 p. 83 에 있다(반례 '직사각형도 네 점을 늘 부수지는 못한다')."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
성장함수와 부서지는 집합은 [[shattering-and-growth-function|부서지는 집합과 성장함수]], $\operatorname{VCdim}$은 [[vc-dimension|VC 차원]]의 것이다. $\mathbb{R}^k$는 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 것이고 $x \in \mathbb{R}^k$의 $i$에서의 값을 $x_i$로 쓴다. 이항계수 $C(n, i)$는 [[binomial-coefficient|이항계수]]의 것이다. 조건 $P(x)$가 성립하는 $x$에서 값이 $1$, 그 밖에서 값이 $0$인 함수를 $x$에 $\mathbf{1}[P(x)]$를 대응시키는 함수라 쓴다.

1. (문턱값) $\mathbb{R}$ 위에서 $x$에 $\mathbf{1}[x \ge a]$를 대응시키는 함수를 모든 $a \in \mathbb{R}$에 걸쳐 모은 가설류의 VC 차원은 $1$이고, $0$ 이상인 모든 정수 $n$에서 성장함수의 값은 $n + 1$이다.
2. (구간) $\mathbb{R}$ 위에서 $x$에 $\mathbf{1}[a \le x \le b]$를 대응시키는 함수를 모든 $a, b \in \mathbb{R}$에 걸쳐 모은 가설류의 VC 차원은 $2$이고, $0$ 이상인 모든 정수 $n$에서 성장함수의 값은 $1 + n + C(n, 2)$이다. $a > b$이면 모든 점에서 값이 $0$인 함수이다.
3. (축에 평행한 상자) $k$가 자연수라 하자. $\mathbb{R}^k$ 위에서 $x$에 $\mathbf{1}[\text{모든 } i \in \{1, \dots, k\} \text{에서 } a_i \le x_i \le b_i]$를 대응시키는 함수를 모든 $a, b \in \mathbb{R}^k$에 걸쳐 모은 가설류의 VC 차원은 $2k$이다. 특히 평면에서 축에 평행한 직사각형의 VC 차원은 $4$이다.
4. (유한 부분집합) $X$가 무한집합이면, 값이 $1$인 점이 유한개뿐인 함수 전체로 이루어진 $X$ 위의 가설류의 VC 차원은 $\infty$이다.
5. (사인) $\mathbb{R}$ 위에서 $x$에 $\mathbf{1}[\sin(\theta x) > 0]$을 대응시키는 함수를 모든 $\theta \in \mathbb{R}$에 걸쳐 모은 가설류의 VC 차원은 $\infty$이다. 더 자세히, $n$이 자연수이고 $y_1, \dots, y_n \in \{0, 1\}$이며
   $$
   \theta = \pi\Bigl(1 + \sum_{i=1}^{n} (1 - y_i) 10^{i}\Bigr)
   $$
   이면 모든 $j \in \{1, \dots, n\}$에서 $\mathbf{1}[\sin(10^{-j}\theta) > 0] = y_j$이다.
:::

:::english
The growth function and shattered sets are as in the entry on them, and $\operatorname{VCdim}$ is as in the entry on the VC dimension. The space $\mathbb{R}^k$ is as in the entry on spaces of real-valued functions, and $x_i$ denotes the value at $i$ of $x \in \mathbb{R}^k$. The binomial coefficient $C(n, i)$ is as in the entry on it. We write $\mathbf{1}[P(x)]$ for the value at $x$ of the function that is $1$ where the condition $P(x)$ holds and $0$ elsewhere.

1. (Thresholds) The class on $\mathbb{R}$ of all functions sending $x$ to $\mathbf{1}[x \ge a]$, $a \in \mathbb{R}$, has VC dimension $1$, and its growth function has the value $n + 1$ at every integer $n \ge 0$.
2. (Intervals) The class on $\mathbb{R}$ of all functions sending $x$ to $\mathbf{1}[a \le x \le b]$, $a, b \in \mathbb{R}$, has VC dimension $2$, and its growth function has the value $1 + n + C(n, 2)$ at every integer $n \ge 0$. If $a > b$, the function is $0$ everywhere.
3. (Axis-parallel boxes) Let $k$ be a natural number. The class on $\mathbb{R}^k$ of all functions sending $x$ to $\mathbf{1}[a_i \le x_i \le b_i \text{ for all } i \in \{1, \dots, k\}]$, $a, b \in \mathbb{R}^k$, has VC dimension $2k$. In particular axis-parallel rectangles in the plane have VC dimension $4$.
4. (Finite subsets) If $X$ is infinite, the class on $X$ of all functions with value $1$ at only finitely many points has VC dimension $\infty$.
5. (Sines) The class on $\mathbb{R}$ of all functions sending $x$ to $\mathbf{1}[\sin(\theta x) > 0]$, $\theta \in \mathbb{R}$, has VC dimension $\infty$. More precisely, if $n$ is a natural number, $y_1, \dots, y_n \in \{0, 1\}$ and
   $$
   \theta = \pi\Bigl(1 + \sum_{i=1}^{n} (1 - y_i) 10^{i}\Bigr),
   $$
   then $\mathbf{1}[\sin(10^{-j}\theta) > 0] = y_j$ for all $j \in \{1, \dots, n\}$.
:::

## 직관

VC 차원을 구하는 일은 두 부분으로 나뉩니다. 먼저 부서지는 점의 자리를 하나 찾습니다. 다음으로 그보다 점이 하나 많으면 나타날 수 없는 무늬가 늘 있음을 보입니다. 처음 세 예에서 나타날 수 없는 무늬는 모두 그림에서 바로 읽을 수 있습니다. 문턱값에서는 왼쪽 점이 $1$이고 오른쪽 점이 $0$인 무늬, 구간에서는 가운데 점만 $0$인 무늬가 그렇습니다.

직사각형에서는 맨 왼쪽, 맨 오른쪽, 맨 위, 맨 아래의 점을 하나씩 고릅니다. 고른 점은 많아야 네 개이고, 이 점들을 모두 품는 직사각형은 나머지 점도 품습니다. 그래서 점이 다섯 개이면 고른 점들만 $1$인 무늬가 나타날 수 없습니다.

처음 두 예와 직사각형에서는 함수를 정하는 실수의 개수가 VC 차원과 같습니다. 문턱값은 하나, 구간은 둘, 직사각형은 넷입니다. 사인의 예는 이것이 일반 법칙이 아님을 보여 줍니다. 실수 $\theta$ 하나만 바꾸어도 진동수를 얼마든지 높일 수 있고, $\theta/\pi$의 십진법 자릿수마다 점 하나의 표시를 적어 넣을 수 있습니다.

## 증명

:::idea
아래쪽 한계는 부서지는 집합을 직접 적어 보인다. 위쪽 한계는 점의 순서와 극단의 점을 써서 나타날 수 없는 무늬를 찾는다. 사인에서는 $10^{-j}\theta/\pi$를 짝수, $1 - y_j$, $0$과 $1$ 사이의 수의 합으로 나눈다.
:::

:::hint
(3)의 아래쪽 한계에는 표준기저의 벡터와 그 음수로 이루어진 $2k$개의 점을 쓰십시오.
:::

:::hint
(5)에서 $i > j$인 항은 $10^{i-j}$을 품으므로 짝수입니다. $i < j$인 항을 모두 더해도 $1/9$보다 작습니다.
:::

:::proof
**(1)의 증명.** 점 $0$에서 $a = 0$이면 값이 $1$이고 $a = 1$이면 값이 $0$이므로 $\{0\}$은 부서진다. $x < x'$인 두 점에서 $x$의 값이 $1$이면 $a \le x < x'$이므로 $x'$의 값도 $1$이다. 곧 $x$에서 $1$, $x'$에서 $0$인 무늬는 없으므로 원소가 두 개인 집합은 부서지지 않는다. VC 차원의 (1)의 (iii)에 의해 VC 차원은 $1$이다.

[[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (1)에 의해 성장함수의 값은 $C(n, 0) + C(n, 1) = 1 + n$ 이하이다. 거꾸로 점 $1, 2, \dots, n$ 위에서 $a = 1, 2, \dots, n + 1$은 $1$의 개수가 차례로 $n, n - 1, \dots, 0$인 무늬를 남기므로 무늬가 $n + 1$개 이상이다.

**(2)의 증명.** 점 $1, 2$ 위에서 $(a, b) = (1, 2), (1, 1), (2, 2), (1, 0)$은 차례로 무늬 $(1, 1), (1, 0), (0, 1), (0, 0)$을 남기므로 $\{1, 2\}$는 부서진다. $x < x' < x''$이고 $x$와 $x''$의 값이 $1$이면 $a \le x < x' < x'' \le b$이므로 $x'$의 값도 $1$이다. 따라서 $(1, 0, 1)$이 나타나지 않아 원소가 세 개인 집합은 부서지지 않는다. VC 차원은 $2$이다.

사우어–셸라흐 보조정리의 (1)에 의해 성장함수의 값은 $C(n, 0) + C(n, 1) + C(n, 2)$ 이하이고, 이항계수의 (2)에 의해 이것은 $1 + n + C(n, 2)$이다. 거꾸로 점 $1, \dots, n$ 위에서 $1 \le a \le b \le n$인 정수의 쌍 $(a, b)$는 값이 $1$인 점이 $a$부터 $b$까지인 무늬를 남기고, 서로 다른 쌍의 무늬는 다르다. 이런 쌍은 $a = b$인 것이 $n$개, $a < b$인 것이 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $C(n, 2)$개이다. 여기에 모두 $0$인 무늬를 더하면 $1 + n + C(n, 2)$개이다.

**(3)의 증명.** $e_1, \dots, e_k$가 [[standard-basis|표준기저]]이고 $D = \{e_1, \dots, e_k, -e_1, \dots, -e_k\}$라 하자. $D$는 원소를 $2k$개 갖는다. $B \subseteq D$에 대하여
$$
\begin{aligned}
a_i &= -1 &&(-e_i \in B), \\
a_i &= -\tfrac{1}{2} &&(-e_i \notin B), \\
b_i &= 1 &&(e_i \in B), \\
b_i &= \tfrac{1}{2} &&(e_i \notin B)
\end{aligned}
$$
로 둔다. 모든 $i$에서 $a_i \le 0 \le b_i$이므로, $e_j$가 상자에 속하는 것은 $1 \le b_j$인 것, 곧 $e_j \in B$인 것과 같다. 마찬가지로 $-e_j$가 상자에 속하는 것은 $a_j \le -1$인 것, 곧 $-e_j \in B$인 것과 같다. 따라서 $D$는 부서진다.

$C \subseteq \mathbb{R}^k$가 원소를 $2k + 1$개 갖는 집합이라 하자. $i \in \{1, \dots, k\}$마다 $C$의 점 가운데 $i$번째 성분이 가장 작은 것 하나와 가장 큰 것 하나를 고르고, 고른 점 전체의 집합을 $E$라 하면 $E$는 원소가 $2k$개 이하이므로 $p \in C - E$인 점이 있다. $E$의 모든 점에서 값이 $1$이면 모든 $i$에서 $a_i \le \min_{x \in C} x_i \le p_i \le \max_{x \in C} x_i \le b_i$이므로 $p$에서도 값이 $1$이다. 따라서 $E$에서 $1$이고 $p$에서 $0$인 무늬가 나타나지 않아 $C$는 부서지지 않는다. VC 차원은 $2k$이다.

**(4)의 증명.** $C$가 $X$의 유한 부분집합이고 $y : C \to \{0, 1\}$이 함수이면, $C$에서 $y$와 같고 $C$ 밖에서 $0$인 함수는 값이 $1$인 점이 유한개이다. 따라서 모든 유한 부분집합이 부서진다. [[infinite-subsets-of-naturals|자연수의 무한 부분집합과 크기가 k 인 부분집합]]의 (1)의 (v)에 의해 $0$ 이상인 정수 $n$마다 원소를 $n$개 갖는 부분집합이 있으므로 VC 차원은 $\infty$이다.

**(5)의 증명.** $j \in \{1, \dots, n\}$을 정하고 $z_i = 1 - y_i \in \{0, 1\}$이라 하자.
$$
\begin{aligned}
\frac{10^{-j}\theta}{\pi} &= q + z_j + r, \\
q &= \sum_{i=j+1}^{n} z_i 10^{i-j}, \\
r &= 10^{-j} + \sum_{i=1}^{j-1} z_i 10^{i-j}
\end{aligned}
$$
이다. $i > j$이면 $10^{i-j}$은 짝수이므로 $q$는 짝수이다. $r > 0$이고, $i - j$는 $-(j - 1)$부터 $-1$까지의 값을 가지므로
$$
\begin{aligned}
r &\le 10^{-j} + \sum_{m=1}^{j-1} 10^{-m} \\
&\le \tfrac{1}{10} + \tfrac{1}{9}\bigl(1 - 10^{-(j-1)}\bigr) < 1
\end{aligned}
$$
이다. 여기서 $\sum_{m=1}^{j-1} 10^{-m} = \frac{1}{9}(1 - 10^{-(j-1)})$은 양변에 $9$를 곱하고 $9 \cdot 10^{-m} = 10^{-(m-1)} - 10^{-m}$을 차례로 더하면 나온다.

[[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\sin(x + 2\pi l) = \sin x$($l$은 정수)이고 $\sin(x + \pi) = -\sin x$이다. 따라서 $z_j = 0$이면 $\sin(10^{-j}\theta) = \sin(\pi r)$이고, $z_j = 1$이면 $\sin(10^{-j}\theta) = -\sin(\pi r)$이다. $0 < \pi r < \pi$이므로 $\sin(\pi r) > 0$이다. 실제로 $\pi r \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)의 (i)이고, $\pi/2 < \pi r < \pi$이면 $\sin(\pi r) = -\sin(\pi r - \pi)$이고 $-\pi/2 < \pi r - \pi < 0$이므로 같은 진술에서 나온다. 그러므로 $\sin(10^{-j}\theta) > 0$인 것은 정확히 $z_j = 0$, 곧 $y_j = 1$일 때이다.

서로 다른 $n$개의 점 $10^{-1}, \dots, 10^{-n}$ 위에서 모든 무늬가 나타나므로, 자연수 $n$마다 원소를 $n$개 갖는 부서지는 집합이 있고 VC 차원은 $\infty$이다.
:::

## 예시와 반례

:::example[점 세 개에 표시를 적어 넣기]
(5)에서 $n = 3$이고 $(y_1, y_2, y_3) = (1, 0, 1)$이면 $\theta = \pi(1 + 100) = 101\pi$입니다. $0.1\theta = 10.1\pi$, $0.01\theta = 1.01\pi$, $0.001\theta = 0.101\pi$이므로 사인의 부호는 차례로 양, 음, 양입니다.
:::

:::counterexample[직사각형도 네 점을 늘 부수지는 못한다]
한 직선 위의 네 점 $(1, 0), (2, 0), (3, 0), (4, 0)$은 축에 평행한 직사각형으로 부서지지 않습니다. 첫째와 셋째 점을 품는 직사각형은 둘째 점도 품습니다. VC 차원이 $4$라는 것은 잘 고른 네 점이 부서진다는 뜻입니다.
:::

:::counterexample[사인 분류기가 부수지 못하는 점들]
사인 분류기의 VC 차원이 $\infty$라고 해서 모든 유한집합이 부서지는 것은 아닙니다. $\sin(\theta \cdot 0) = 0$이므로 $0$에서의 값은 늘 $0$이고, $0$을 원소로 갖는 집합은 부서지지 않습니다. $0$을 빼도 마찬가지입니다. 점 $1$과 $-1$에서 $\sin \theta$와 $\sin(-\theta)$는 함께 양수일 수 없으므로 $\{1, -1\}$은 부서지지 않습니다.
:::

## 확인 질문

:::check[축에 평행한 정사각형만 모으면 VC 차원은 4 보다 클 수 있는가?]
클 수 없습니다. 정사각형은 직사각형이므로 [[vc-dimension|VC 차원]]의 (3)에 의해 VC 차원은 $4$ 이하입니다.
:::

:::check[x ≤ a 이면 1 인 함수들과 x ≥ a 이면 1 인 함수들을 함께 모으면 VC 차원은 얼마인가?]
$2$입니다. 점 $1, 2$ 위에서 $x \ge a$ 꼴이 $(1, 1), (0, 1), (0, 0)$을, $x \le 1$이 $(1, 0)$을 남깁니다. 점 세 개 위에서는 $(1, 0, 1)$이 나타나지 않습니다.
:::
