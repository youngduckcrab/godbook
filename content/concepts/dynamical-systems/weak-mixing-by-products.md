---
title: 곱으로 판정하는 약한 섞임
title_en: Weak Mixing via Products
aliases: [약한 섞임과 곱의 에르고딕성, 약한 섞임의 곱 판정, 약한 섞임인 변환의 곱, weak mixing and ergodicity of products, T times T is ergodic, product characterization of weak mixing]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A05"]
level: undergrad
summary: "보측변환 T 가 약한 섞임인 것은 T 를 둘 나란히 놓은 곱이 에르고딕인 것과 같고, 모든 집합대수 확률공간의 모든 에르고딕 보측변환과의 곱이 에르고딕인 것과도 같음을 증명한다. 약한 섞임끼리의 곱은 약한 섞임이고 섞임끼리의 곱은 섞임이다."
requires: [weakly-mixing-map, mixing-map, ergodic-map, ergodic-map-examples, product-of-set-algebra-probabilities, set-algebra-probability-from-a-measure-space, measure-preserving-map, multiplication-by-b-is-mixing, squeeze-lemma]
proof: full
sources:
  - ref: shi-ergodic-theory-notes
    loc: "Week 5, Theorem 5.3 (p.11)"
    checked: original
    note: "출처는 (1)의 네 조건이 같다는 것을 곱 σ-대수 위에서 진술하고, 증명은 조건들을 도는 순서와 근사에 관한 보조정리(Lemma 5.4)만 적는다. 이 항목은 σ-대수 대신 직사각형 유한 개의 합집합 전체 위에서 진술하고 증명한다."
  - ref: ryzhikov-ergodic-transformations
    loc: "4절의 성질 3, 4, 5 와 Theorem 4.1, 그 증명의 3→4, 4→5, 5→3 (pp.13–15)"
    checked: original
    note: "역이 있는 변환에서 같은 동치를 다룬다. 성질 3, 4, 5 가 차례로 (b), (a), (c)이다. (b)에서 (a)로 가는 증명은 출처의 3→4 와 같은 길로, 상관과 그 제곱의 평균을 비교한다. (a)에서 (c)로 가는 것을 출처는 작용소의 약한 극한으로 설명하고, 이 항목은 직사각형의 상관을 직접 어림한다. 출처는 5→3 을 자명하다고 적는다. 이 항목은 한 점으로 된 공간을 써서 T 자신이 에르고딕임을 먼저 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간과 보측변환, $T^{-k}(A)$는 [[measure-preserving-map|보측변환]], 에르고딕과 상관은 [[ergodic-map|에르고딕 보측변환]], 약한 섞임은 [[weakly-mixing-map|약한 섞임 보측변환]], 섞임은 [[mixing-map|섞임 보측변환]]의 것이다. 직사각형, 집합대수 $\mathcal{A} \otimes \mathcal{B}$와 곱확률 $\mu \times \nu$, 보측변환의 곱 $T \times S$는 [[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 것이다. $\mathcal{A} \otimes \mathcal{B}$는 직사각형 유한 개의 합집합 전체이고, $T \times S$에 관한 말은 모두 $(X \times Y, \mathcal{A} \otimes \mathcal{B}, \mu \times \nu)$의 보측변환으로서의 말이다. 아래에서 $T$는 집합대수 확률공간 $(X, \mathcal{A}, \mu)$의 보측변환이다.

1. (같은 말) 다음 넷은 서로 같은 말이다.
   - (a) $T$는 약한 섞임이다.
   - (b) $T \times T$는 에르고딕이다.
   - (c) 모든 집합대수 확률공간 $(Y, \mathcal{B}, \nu)$와 그 모든 에르고딕 보측변환 $S$에 대하여 $T \times S$는 에르고딕이다.
   - (d) $T \times T$는 약한 섞임이다.
2. (곱과 두 인수) $S$가 집합대수 확률공간 $(Y, \mathcal{B}, \nu)$의 보측변환이라 하자.
   - (i) $T \times S$가 약한 섞임인 것은 정확히 $T$와 $S$가 모두 약한 섞임일 때이다.
   - (ii) $T \times S$가 섞임인 것은 정확히 $T$와 $S$가 모두 섞임일 때이다.
   - (iii) $T \times S$가 에르고딕이면 $T$와 $S$는 모두 에르고딕이다. 거꾸로 $T$와 $S$가 에르고딕이어도 $T \times S$는 에르고딕이 아닐 수 있다.
:::

:::english
Set-algebra probability spaces, measure-preserving maps and $T^{-k}(A)$, ergodic maps and correlations, weakly mixing maps and mixing maps are as defined earlier on this site. Rectangles, the algebra of sets $\mathcal{A} \otimes \mathcal{B}$, the product probability $\mu \times \nu$ and the product $T \times S$ of measure-preserving maps are as in the entry on products of two set-algebra probability spaces. Here $\mathcal{A} \otimes \mathcal{B}$ consists of all unions of finitely many rectangles, and everything said about $T \times S$ refers to it as a measure-preserving map of $(X \times Y, \mathcal{A} \otimes \mathcal{B}, \mu \times \nu)$. Below, $T$ is a measure-preserving map of a set-algebra probability space $(X, \mathcal{A}, \mu)$.

1. (Equivalent conditions) The following four are equivalent.
   - (a) $T$ is weakly mixing.
   - (b) $T \times T$ is ergodic.
   - (c) For every set-algebra probability space $(Y, \mathcal{B}, \nu)$ and every ergodic measure-preserving map $S$ of it, $T \times S$ is ergodic.
   - (d) $T \times T$ is weakly mixing.
2. (A product and its two factors) Let $S$ be a measure-preserving map of a set-algebra probability space $(Y, \mathcal{B}, \nu)$.
   - (i) $T \times S$ is weakly mixing if and only if both $T$ and $S$ are weakly mixing.
   - (ii) $T \times S$ is mixing if and only if both $T$ and $S$ are mixing.
   - (iii) If $T \times S$ is ergodic, then both $T$ and $S$ are ergodic. Conversely, $T \times S$ may fail to be ergodic even if $T$ and $S$ are ergodic.
:::

## 직관

같은 변환 $T$로 움직이는 두 점 $x$, $y$를 서로 상관없이 고르고 나란히 지켜본다고 합시다. $T \times T$가 에르고딕이라는 것은 이 두 점의 짝이 $X \times X$를 고르게 돌아다닌다는 뜻입니다. 두 점이 따로따로 고르게 돌아다녀도 짝은 그렇지 않을 수 있습니다. 둘레가 같은 트랙을 같은 빠르기로 도는 두 사람은 저마다 트랙을 고르게 지나지만 둘 사이의 간격은 처음 그대로입니다. 약한 섞임은 이런 숨은 관계가 남지 않는다는 것과 같습니다.

제곱이 나오는 까닭은 간단합니다. 두 점이 모두 $A$에서 출발해 $k$번 뒤에 모두 $B$에 있을 확률은 한 점의 상관의 제곱입니다. 그러므로 $T \times T$가 에르고딕이면 $T$의 상관의 평균만이 아니라 그 제곱의 평균도 알 수 있고, 두 평균을 알면 상관이 평균 둘레에서 얼마나 흩어지는지도 알 수 있습니다.

(b)와 (c)에는 절댓값도 밀도가 $0$인 집합도 나오지 않습니다. 약한 섞임을 에르고딕이라는 말만으로 적은 것입니다. (c)에서 $S$는 다른 공간의 변환이어도 됩니다. 약한 섞임인 변환은 어떤 에르고딕 변환과 나란히 놓아도 에르고딕성을 해치지 않습니다.

측도공간을 다루는 책에서는 직사각형들이 생성하는 σ-대수 위에서 이 정리를 말합니다. 여기서는 $\mathcal{A}$가 σ-대수이더라도 언제나 직사각형 유한 개의 합집합만 봅니다.

## 증명

:::idea
직사각형의 상관은 두 상관의 곱 $x_k y_k$이다. $x_k$가 평균의 뜻으로 상수 $a$에 가까우면 $x_k y_k$의 평균은 $a$와 $y_k$의 평균의 곱에 가깝다. 거꾸로 $T \times T$에서 $A \times X$와 $B \times X$를 보면 $x_k$의 평균이, $A \times A$와 $B \times B$를 보면 $x_k^2$의 평균이 나온다.
:::

:::hint
(b)에서 (a)로: [[weakly-mixing-map|약한 섞임 보측변환]]의 (1)의 (c)는 두 평균에 관한 조건이다. 저마다 어떤 직사각형의 상관인가?
:::

:::hint
(c)에서 (b)로: $S = T$로 두려면 $T$가 에르고딕이라는 것을 먼저 알아야 한다. $Y$를 가장 작은 공간으로 두고 (c)를 쓰면 무엇을 얻는가?
:::

:::proof
[[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 번호는 "곱의 (n)"으로, [[weakly-mixing-map|약한 섞임 보측변환]]의 번호는 "약한 섞임의 (n)"으로 인용한다. 직사각형 전체의 집합을 $\mathcal{G}$라 하자. 곱의 (1)의 (iii)에 의해 $\mathcal{A} \otimes \mathcal{B}$의 모든 원소는 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이다.

**직사각형의 상관.** $S$가 $(Y, \mathcal{B}, \nu)$의 보측변환이고 $A, A' \in \mathcal{A}$, $B, B' \in \mathcal{B}$라 하자. $0$ 이상인 정수 $k$에 대하여
$$
\begin{aligned}
x_k &= \mu(A \cap T^{-k}(A')), \\
y_k &= \nu(B \cap S^{-k}(B')), \\
a &= \mu(A)\,\mu(A'), \\
b &= \nu(B)\,\nu(B')
\end{aligned}
$$
으로 두자. 네 수는 모두 $0$ 이상 $1$ 이하이다. 곱의 (4)의 (ii)에 의해 직사각형 $A \times B$와 $A' \times B'$의 $T \times S$에서의 $k$걸음 뒤의 상관은 $x_k y_k$이고, 곱의 (3)의 (i)에 의해 두 직사각형의 확률의 곱은 $ab$이다. 특히 $B = B' = Y$이면 모든 $k$에서 $y_k = 1$이고 $b = 1$이므로 상관은 $x_k$, 확률의 곱은 $a$이다. $A = A' = X$이면 마찬가지로 $y_k$와 $b$이다.

**(2)** *곱에서 인수로.* $T \times S$가 에르고딕이면 $A \times Y$와 $A' \times Y$의 상관의 평균 $\frac{1}{n} \sum_{k=0}^{n-1} x_k$가 $a$로 수렴한다. $A$, $A'$은 $\mathcal{A}$의 임의의 원소이므로 $T$는 에르고딕이다. $T \times S$가 약한 섞임이면 같은 직사각형에서 $\frac{1}{n} \sum_{k=0}^{n-1} |x_k - a|$가 $0$으로 수렴하므로 $T$는 약한 섞임이고, 섞임이면 $x_k$가 $a$로 수렴하므로 $T$는 섞임이다. $X \times B$와 $X \times B'$을 쓰면 $S$에서도 같은 결론을 얻는다. 이것으로 (iii)의 첫 문장과 (i), (ii)의 한 방향을 얻었다.

*인수에서 곱으로.* 모든 $k$에서
$$
\begin{aligned}
&|x_k y_k - ab| \\
&\quad = |(x_k - a)\,y_k + a\,(y_k - b)| \\
&\quad \le |x_k - a| + |y_k - b|
\end{aligned}
$$
이다. $T$와 $S$가 약한 섞임이면 오른쪽의 평균은 $0$으로 수렴하므로 왼쪽의 평균도 $0$으로 수렴한다([[squeeze-lemma|조임 정리]]의 (1)). 약한 섞임의 (4)를 $\mathcal{G}$에 쓰면 $T \times S$는 약한 섞임이다. $T$와 $S$가 섞임이면 $x_k y_k$는 $ab$로 수렴하므로 [[mixing-map|섞임 보측변환]]의 (4)의 (iii)과 (ii)에 의해 $T \times S$는 섞임이다.

*(iii)의 둘째 문장.* $X = \{0, 1\}$에 고른 확률 $P$를 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$가 두 점을 맞바꾼다고 하자. $X$ 전체가 한 점의 궤도이므로 $T$는 에르고딕이다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (iii)). $D = (\{0\} \times \{0\}) \cup (\{1\} \times \{1\})$은 $(T \times T)^{-1}(D) = D$이고 곱의 (3)의 (i)에 의해 확률이 $\tfrac{1}{4} + \tfrac{1}{4} = \tfrac{1}{2}$이다. [[ergodic-map|에르고딕 보측변환]]의 (4)의 (iii)에 의해 $T \times T$는 에르고딕이 아니다.

**(1)** *(a)이면 (c).* $T$가 약한 섞임이고 $S$가 에르고딕이라 하자. $0 \le y_k \le 1$이고 $0 \le a \le 1$이므로
$$
\begin{aligned}
&\biggl| \frac{1}{n} \sum_{k=0}^{n-1} x_k y_k - ab \biggr| \\
&\quad = \biggl| \frac{1}{n} \sum_{k=0}^{n-1} (x_k - a)\,y_k \\
&\qquad\quad + a \biggl( \frac{1}{n} \sum_{k=0}^{n-1} y_k - b \biggr) \biggr| \\
&\quad \le \frac{1}{n} \sum_{k=0}^{n-1} |x_k - a| \\
&\qquad + \biggl| \frac{1}{n} \sum_{k=0}^{n-1} y_k - b \biggr|
\end{aligned}
$$
이다. 오른쪽의 첫 항은 $T$가 약한 섞임이므로, 둘째 항은 $S$가 에르고딕이므로 $0$으로 수렴한다. 따라서 $\mathcal{G}$의 모든 두 원소에서 상관의 평균이 확률의 곱으로 수렴하고, 에르고딕 보측변환의 (3)에 의해 $T \times S$는 에르고딕이다.

*(c)이면 (b).* 먼저 $Y = \{0\}$에 고른 확률을 주자. 원소가 하나이므로 에르고딕 보측변환의 (5)에 의해 $Y$의 항등함수 $i_Y$는 에르고딕이다. (c)에 의해 $T \times i_Y$는 에르고딕이고, 이미 증명한 (2)의 (iii)의 첫 문장에 의해 $T$는 에르고딕이다. 그러므로 (c)를 $(Y, \mathcal{B}, \nu) = (X, \mathcal{A}, \mu)$, $S = T$에 쓸 수 있고, $T \times T$는 에르고딕이다.

*(b)이면 (a).* $A, A' \in \mathcal{A}$이고 $x_k$, $a$가 위의 것이라 하자. $S = T$로 두고 $T \times T$의 에르고딕성을 두 쌍의 직사각형에 쓴다. $A \times X$와 $A' \times X$의 상관은 $x_k$, 확률의 곱은 $a$이므로 $\frac{1}{n} \sum_{k=0}^{n-1} x_k$는 $a$로 수렴한다. $A \times A$와 $A' \times A'$의 상관은 $x_k^2$, 확률의 곱은 $a^2$이므로 $\frac{1}{n} \sum_{k=0}^{n-1} x_k^2$은 $a^2$으로 수렴한다. 이것이 약한 섞임의 (1)의 (c)이므로 (a)가 성립하고, $A$, $A'$은 임의이므로 $T$는 약한 섞임이다.

*(a)와 (d).* (2)의 (i)에서 $S = T$로 둔 것이다.
:::

## 예시와 반례

:::example[2배 사상과 3배 사상을 나란히 놓기]
$T_2$와 $T_3$은 섞임이므로([[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3)) (2)의 (ii)에 의해 $T_2 \times T_3$은 단위정사각형 $[0, 1) \times [0, 1)$에서 섞임입니다. 첫 좌표는 이진법의 첫 숫자를, 둘째 좌표는 삼진법의 첫 숫자를 지우는 변환입니다.

$D = [0, \tfrac{1}{2}) \times [0, \tfrac{1}{3})$이라 합시다. $k \ge 1$이면 b배 사상의 섞임의 (1)에 의해 $[0, \tfrac{1}{2})$의 $T_2$에서의 상관은 $\tfrac{1}{4}$, $[0, \tfrac{1}{3})$의 $T_3$에서의 상관은 $\tfrac{1}{9}$입니다. 따라서 $D$와 $D$의 상관은 한 걸음 뒤부터 $\tfrac{1}{36}$이고, 이것은 $D$의 확률 $\tfrac{1}{6}$의 제곱과 정확히 같습니다.
:::

:::counterexample[에르고딕 변환 하나와의 곱만 에르고딕인 경우]
$T$가 $\{0, 1\}$의 두 점을 맞바꾸고 $S$가 $\{0, 1, 2\}$에서 $0$을 $1$로, $1$을 $2$로, $2$를 $0$으로 보내며, 두 집합에 고른 확률을 준다고 합시다. $T \times S$는 여섯 점을
$$
\begin{aligned}
&(0, 0),\ (1, 1),\ (0, 2), \\
&(1, 0),\ (0, 1),\ (1, 2)
\end{aligned}
$$
의 차례로 돌고 $(0, 0)$으로 돌아옵니다. 여섯 점의 확률은 모두 $\tfrac{1}{6}$이고 전체가 한 점의 궤도이므로 $T \times S$는 에르고딕입니다([[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (iii)). 그러나 $T \times T$는 에르고딕이 아니므로 $T$는 약한 섞임이 아닙니다. (c)의 "모든"을 "어떤"으로 바꾸면 (a)와 같은 말이 아닙니다.
:::

## 확인 질문

:::check[$T$가 약한 섞임이고 $S$가 에르고딕이면 $T \times S$는 약한 섞임인가?]
$S$가 약한 섞임이 아니면 아닙니다. (2)의 (i)에 의해 $T \times S$가 약한 섞임이면 $S$도 약한 섞임이기 때문입니다. 예를 들어 $T$가 $2$배 사상이고 $S$가 두 점을 맞바꾸는 변환이면, (1)의 (c)에 의해 $T \times S$는 에르고딕이지만 약한 섞임은 아닙니다. $S$의 둘째 반복이 항등함수라는 성질이 곱의 둘째 좌표에 그대로 남아 있습니다.
:::

:::check[$T$가 약한 섞임이면 네 점을 나란히 움직이는 $(T \times T) \times (T \times T)$도 에르고딕인가?]
그렇습니다. (1)의 (d)에 의해 $T \times T$는 약한 섞임입니다. 이 변환을 $T$의 자리에 놓고 (a)이면 (b)임을 쓰면 $(T \times T) \times (T \times T)$가 에르고딕입니다. 다시 (d)를 쓰면 이것도 약한 섞임이므로 여덟 점, 열여섯 점으로 이어 갈 수 있습니다. 두 점의 짝에서 숨은 관계가 없으면 더 많은 점을 나란히 놓아도 없습니다. 에르고딕이기만 한 변환에서는 이런 일이 첫 단계부터 막힐 수 있습니다.
:::
