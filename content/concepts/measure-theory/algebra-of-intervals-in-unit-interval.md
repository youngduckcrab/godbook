---
title: 단위구간의 구간들의 집합대수
title_en: The Algebra of Finite Unions of Intervals in [0, 1)
aliases: [구간들의 집합대수 위의 길이, 유한 개의 구간의 합집합의 길이, algebra of finite unions of half-open intervals]
kind: theorem
field: measure-theory
msc: ["28A05", "28A10", "26A42"]
level: undergrad
summary: "[0, 1) 안에서 왼쪽 끝을 담고 오른쪽 끝을 담지 않는 구간 유한 개의 합집합 전체가 집합대수이고, 그 원소마다 서로 떨어진 구간들로 쓰는 방법이 하나뿐이며, 길이의 합이 이 집합대수 위의 확률이라는 것을 증명한다."
requires: [set-algebra-probability, step-function, indicator-function, finite-sum-of-reals, increasing-listing-of-finite-set, daniell-condition-for-step-functions, geometric-sequence-limit, geometric-series, rationals-are-dense, archimedean-property, square-root-exists]
proof: full
sources:
  - ref: blackstone-mikusinski-daniell-integral
    loc: 2절 Daniell Spaces, Example 2.4, Lemma 2.5 (p.2–3), Theorem 2.6 (p.3)
    checked: original
    note: "출처 Theorem 2.6 은 음이 아닌 계단함수(출처의 simple function)의 열이 감소하고 모든 점에서 0 으로 가면 적분이 0 으로 간다는 것이다. 이 항목의 (3)은 그것의 한 변수 판인 daniell-condition-for-step-functions 를 지시함수의 열에 써서 얻는다. 출처 Lemma 2.5 는 구간 하나를 서로소인 구간의 열로 나누면 길이의 합이 같다는 것으로, (3)의 가산 가법성에서 합집합이 구간 하나이고 각 항도 구간 하나인 경우이다."
  - ref: mathlib4-ergodic-theory
    loc: "AddContent.onIoc (MeasureTheory/Measure/AddContent.lean:393), onIoc_apply (:453), addContent_iUnion_eq_sum_of_tendsto_zero (:594)"
    checked: original
    note: "출처의 onIoc 은 왼쪽 끝을 담지 않고 오른쪽 끝을 담는 구간 (u, v] 에 f(v) − f(u) 를 주는 유한 가법적 함수이다. 이 항목은 왼쪽 끝을 담고 오른쪽 끝을 담지 않는 구간을 쓰고 f(x) = x 인 경우만 다룬다. 가산 가법성을 공집합에서의 연속으로 확인하는 것은 출처의 :594 의 정리와 같은 길이다."
  - ref: kanovei-katz-positive-function-vanishing-integral
    loc: 1절 Introduction (p.1–2); 2절 On Lebesgue measure in the Feferman–Levy model (p.2–3)
    checked: original
    note: "출처는 1절(p.1)에서 르베그 측도가 가산 가법적이라는 명제가 선택 공리의 약한 꼴이고 'it cannot be proved in Zermelo–Fraenkel set theory ZF' 라고 적는다. 이 항목이 르베그 측도를 쓰지 않고 구간 유한 개의 합집합의 길이만 쓰는 것은 이 때문이다. (3)의 가산 가법성은 합집합이 다시 구간 유한 개의 합집합인 집합열에 대한 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수와 그 위의 확률, 집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이다. $a \le b$인 실수 $a$, $b$에 대한 $[a, b)$($a = b$이면 공집합이다), 계단함수와 그 적분 $\int_{\mathbb{R}}$, 표준 조각열은 [[step-function|계단함수와 그 적분]]의 것이다. $\mathbb{R}$의 부분집합 $A$의 지시함수 $\chi_A$는 정의역을 $\mathbb{R}$로 둔 [[indicator-function|지시함수]]이고, 유한 합 $\sum_{i=1}^{r}$은 [[finite-sum-of-reals]]의 것이다.

**구간들의 집합족.** $[0, 1)$의 부분집합 $A$ 가운데, $0$ 이상인 정수 $r$과 $0 \le a_i \le b_i \le 1$인 실수 $a_i$, $b_i$($1 \le i \le r$)가 있어
$$
A = \bigcup \bigl\{[a_i, b_i) : 1 \le i \le r\bigr\}
$$
인 것 전체의 집합을 $\mathcal{I}$라 한다. $r = 0$이면 $A = \emptyset$이다.

다음이 성립한다.

1. (집합대수와 구간 조각)
   - (i) $\mathcal{I}$는 $[0, 1)$ 위의 집합대수이다. $0 \le a \le b \le 1$이면 $[a, b) \in \mathcal{I}$이다.
   - (ii) $A \subseteq [0, 1)$에 대하여, $A \in \mathcal{I}$인 것은 정확히 $\chi_A$가 계단함수일 때이다.
   - (iii) $A \in \mathcal{I}$이면
     $$
     \begin{gathered}
     0 \le a_1 < b_1 < a_2 < b_2 < \cdots \\
     \cdots < a_r < b_r \le 1, \\
     A = \bigcup \bigl\{[a_i, b_i) : 1 \le i \le r\bigr\}
     \end{gathered}
     $$
     인 정수 $r \ge 0$과 실수 $a_i$, $b_i$가 정확히 한 가지 있다. $r = 0$인 것은 정확히 $A = \emptyset$일 때이다. 이 $[a_1, b_1), \dots, [a_r, b_r)$를 $A$의 **구간 조각**이라 한다. 이것은 $A$만으로 정해진다. 특히 $\mathcal{I}$의 모든 원소는 서로소인 유한 개의 $[c, d)$($0 \le c < d \le 1$)의 합집합이다.
   - (iv) $\mathcal{I}$의 공집합이 아닌 원소는 $0 \le a < b \le 1$인 어떤 $[a, b)$를 포함한다. 따라서 $[0, 1)$의 한 점으로 된 집합은 $\mathcal{I}$의 원소가 아니다.
2. (길이) $A \in \mathcal{I}$에서 $\lambda(A) = \int_{\mathbb{R}} \chi_A$로 정하고 $A$의 **길이**라 한다.
   - (i) $s$가 $0$ 이상인 정수이고 $0 \le c_i \le d_i \le 1$($1 \le i \le s$)이며, $[c_1, d_1), \dots, [c_s, d_s)$가 서로소이고 그 합집합이 $A$이면 $\lambda(A) = \sum_{i=1}^{s} (d_i - c_i)$이다. 이 값은 $A$를 그렇게 나누는 방법에 따라 달라지지 않는다. 특히 $\lambda([a, b)) = b - a$이고, 구간 조각으로 $\lambda(A) = \sum_{i=1}^{r} (b_i - a_i)$이다.
   - (ii) $A$의 표준 조각열을 $(p_i)$, $(q_i)$라 하면, $n$번째 항이 $[p_n, q_n)$인 집합열은 $\mathcal{I}$의 원소로 된 서로소인 집합열이고 합집합이 $A$이며 $\sum_{i=1}^{\infty} \lambda([p_i, q_i)) = \lambda(A)$이다.
   - (iii) $0 \le \lambda(A) \le 1$이고, $\lambda(A) = 0$인 것은 정확히 $A = \emptyset$일 때이다.
3. (확률) $\lambda$는 $\mathcal{I}$ 위의 확률이다. 곧 $([0, 1), \mathcal{I}, \lambda)$는 집합대수 확률공간이다.
:::

:::english
Algebras of sets, probabilities on them and set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them. The sets $[a, b)$ for real numbers $a \le b$ (empty when $a = b$), step functions, their integral $\int_{\mathbb{R}}$ and standard sequences of pieces are as in the entry on step functions. For a subset $A$ of $\mathbb{R}$, $\chi_A$ is the indicator function with domain $\mathbb{R}$, and finite sums $\sum_{i=1}^{r}$ are as in the entry on finite sums of reals.

**The family of intervals.** Let $\mathcal{I}$ be the set of all subsets $A$ of $[0, 1)$ for which there are an integer $r \ge 0$ and real numbers $a_i$, $b_i$ with $0 \le a_i \le b_i \le 1$ ($1 \le i \le r$) such that
$$
A = \bigcup \bigl\{[a_i, b_i) : 1 \le i \le r\bigr\}.
$$
If $r = 0$, then $A = \emptyset$.

The following hold.

1. (Algebra of sets and interval pieces)
   - (i) $\mathcal{I}$ is an algebra of sets on $[0, 1)$. If $0 \le a \le b \le 1$, then $[a, b) \in \mathcal{I}$.
   - (ii) For $A \subseteq [0, 1)$, $A \in \mathcal{I}$ if and only if $\chi_A$ is a step function.
   - (iii) If $A \in \mathcal{I}$, then there is exactly one choice of an integer $r \ge 0$ and real numbers $a_i$, $b_i$ with
     $$
     \begin{gathered}
     0 \le a_1 < b_1 < a_2 < b_2 < \cdots \\
     \cdots < a_r < b_r \le 1, \\
     A = \bigcup \bigl\{[a_i, b_i) : 1 \le i \le r\bigr\}.
     \end{gathered}
     $$
     Here $r = 0$ if and only if $A = \emptyset$. These $[a_1, b_1), \dots, [a_r, b_r)$ are called the **interval pieces** of $A$. They are determined by $A$ alone. In particular, every element of $\mathcal{I}$ is a union of finitely many pairwise disjoint sets $[c, d)$ with $0 \le c < d \le 1$.
   - (iv) Every nonempty element of $\mathcal{I}$ contains some $[a, b)$ with $0 \le a < b \le 1$. Hence a one-point subset of $[0, 1)$ is not an element of $\mathcal{I}$.
2. (Length) For $A \in \mathcal{I}$, set $\lambda(A) = \int_{\mathbb{R}} \chi_A$ and call it the **length** of $A$.
   - (i) If $s$ is an integer $\ge 0$, $0 \le c_i \le d_i \le 1$ ($1 \le i \le s$), and $[c_1, d_1), \dots, [c_s, d_s)$ are pairwise disjoint with union $A$, then $\lambda(A) = \sum_{i=1}^{s} (d_i - c_i)$. This value does not depend on the way $A$ is divided. In particular $\lambda([a, b)) = b - a$, and in terms of the interval pieces $\lambda(A) = \sum_{i=1}^{r} (b_i - a_i)$.
   - (ii) Let $(p_i)$, $(q_i)$ be the standard sequence of pieces of $A$. The sequence of sets whose $n$-th term is $[p_n, q_n)$ is a pairwise disjoint sequence of elements of $\mathcal{I}$ with union $A$, and $\sum_{i=1}^{\infty} \lambda([p_i, q_i)) = \lambda(A)$.
   - (iii) $0 \le \lambda(A) \le 1$, and $\lambda(A) = 0$ if and only if $A = \emptyset$.
3. (Probability) $\lambda$ is a probability on $\mathcal{I}$. That is, $([0, 1), \mathcal{I}, \lambda)$ is a set-algebra probability space.
:::

## 직관

자 위에 색 테이프를 몇 조각 붙인 모습을 떠올리면 됩니다. 붙인 곳과 붙이지 않은 곳을 바꾸어도, 두 사람이 붙인 테이프를 겹쳐 놓아도, 결과는 다시 테이프 몇 조각입니다. 이것이 $\mathcal{I}$가 집합대수라는 말이고, 맞닿은 조각을 하나로 이어 붙여 읽으면 조각들이 하나로 정해집니다. 왼쪽 끝을 담고 오른쪽 끝을 담지 않는 구간만 쓰므로 맞닿은 두 조각은 겹치지도 벌어지지도 않습니다.

길이의 합이 나누는 방법에 무관하다는 것은 당연해 보이지만, 가산 가법성은 그렇지 않습니다. 조각을 끝없이 많이 이어 붙여 다시 유한 개의 구간이 되었을 때, 길이가 조금이라도 새어 나가지 않는다는 주장이기 때문입니다. 이것을 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (4)로 확인합니다. 줄어들어 텅 비는 집합열의 길이가 $0$으로 가는지만 보면 되고, 그것은 르베그 적분 강의에서 [[daniell-condition-for-step-functions|감소하여 0 으로 가는 계단함수열의 적분]]으로 이미 증명했습니다.

## 증명

:::idea
$[0, 1)$의 부분집합 $A$가 $\mathcal{I}$에 드는 것은 지시함수가 계단함수인 것과 같다. 그러면 집합의 연산은 계단함수의 연산이 되고, 길이는 적분이 되며, 구간 조각은 불연속점을 크기순으로 늘어놓은 것이 된다.
:::

:::hint
값이 $0$이나 $1$뿐인 계단함수의 불연속점 $d_0 < d_1 < \dots < d_m$에서는 값이 바뀐다. 처음과 끝의 바깥에서 값이 $0$이라는 것을 함께 쓰면, 이웃한 칸의 값은 $1, 0, 1, \dots, 1$의 차례이다.
:::

:::hint
(3)은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (4)의 (b)를 확인하면 된다. 감소하고 교집합이 공집합인 집합열 $(A_n)$에서 $\chi_{A_n}(x)$는 모든 실수 $x$에서 $0$으로 수렴한다.
:::

:::proof
계단함수의 성질은 [[step-function|계단함수와 그 적분]]의 번호로, 지시함수의 성질은 [[indicator-function|지시함수]]의 번호로 인용한다.

**(1)의 (ii)와 (iii)의 존재.** $A \in \mathcal{I}$이면 계단함수의 (7)의 (i)에 의해 $\chi_A$는 계단함수이다.

거꾸로 $A \subseteq [0, 1)$이고 $\chi_A$가 계단함수라 하자. $A = \emptyset$이면 $r = 0$으로 (iii)의 꼴이다. $A \ne \emptyset$이면 $\chi_A$는 영함수가 아니므로 계단함수의 (3)의 (iii)의 표준 계단 꼴이 있다. 그 점을 $d_0 < d_1 < \dots < d_m$, 값을 $v_1, \dots, v_m$이라 하고 $v_0 = v_{m+1} = 0$으로 두자. $\{d_0, \dots, d_m\}$은 $\chi_A$의 불연속점 전체의 집합이므로, 계단함수의 (3)의 (i)에 의해 $0 \le j \le m$인 모든 정수 $j$에서 $v_j \ne v_{j+1}$이다. 모든 $v_j$는 $0$이거나 $1$이고 $v_0 = 0$이므로, $v_j$는 $j$가 홀수이면 $1$, 짝수이면 $0$이다. $v_{m+1} = 0$이므로 $m + 1$은 짝수이고, $m + 1 = 2r$인 자연수 $r$이 있다. $1 \le i \le r$에서
$$
a_i = d_{2i-2}, \qquad b_i = d_{2i-1}
$$
로 두면 $a_1 < b_1 < a_2 < \dots < a_r < b_r$이고, 계단 꼴의 정의에 의해 $A$는 값이 $1$인 칸 $[d_{2i-2}, d_{2i-1}) = [a_i, b_i)$들의 합집합이다. $a_1 \in A \subseteq [0, 1)$이므로 $0 \le a_1$이다. $1 < b_r$이라면 $y = \max\{1, a_r\}$은 $a_r \le y < b_r$이어서 $A$의 원소인데 $1 \le y$이므로 $A \subseteq [0, 1)$에 어긋난다. 따라서 $b_r \le 1$이다. 곧 (iii)의 꼴이 있고, 특히 $A \in \mathcal{I}$이다.

**(1)의 (iii)의 유일성.** $A$가 (iii)의 꼴로 쓰였다고 하자. $r \ge 1$이면 $a_1 \in A$이므로, $r = 0$인 것은 정확히 $A = \emptyset$일 때이다. $r \ge 1$이라 하자. $\chi_A$는 점 $a_1, b_1, a_2, b_2, \dots, a_r, b_r$과 값 $1, 0, 1, \dots, 0, 1$의 계단 꼴을 갖는다. 이웃한 값이 모두 다르고 처음과 끝의 값이 $0$이 아니므로, 계단함수의 (3)의 (i)에 의해 $\chi_A$의 불연속점 전체의 집합은 이 $2r$개의 점의 집합이다. 이 집합은 $A$만으로 정해지고, 그 크기순 나열은 하나뿐이다([[increasing-listing-of-finite-set|유한집합을 크기순으로 늘어놓기]]의 (1)). 따라서 $r$과 $a_i$, $b_i$는 $A$만으로 정해진다. $b_i < a_{i+1}$이므로 구간 조각들은 서로소이고, 마지막 문장이 나온다.

**(1)의 (i).** $[a, b)$가 $\mathcal{I}$의 원소인 것은 정의에서 $r = 1$인 경우이다. 특히 (SA1) $[0, 1) \in \mathcal{I}$이다. $A$, $B$가 $\mathcal{I}$의 원소이면 (ii)에 의해 $\chi_A$, $\chi_B$는 계단함수이다. $A \subseteq [0, 1)$이므로 모든 실수 $x$에서 $\chi_{[0, 1) - A}(x) = \chi_{[0, 1)}(x) - \chi_A(x)$이고, 지시함수의 (3)에 의해 $\chi_{A \cup B} = \max\{\chi_A, \chi_B\}$이다. 계단함수의 (5)에 의해 둘 다 계단함수이므로, (ii)에 의해 $[0, 1) - A$와 $A \cup B$는 $\mathcal{I}$의 원소이다. 곧 (SA2)와 (SA3)이 성립한다.

**(1)의 (iv).** 공집합이 아닌 원소는 (iii)에서 $r \ge 1$이므로 $[a_1, b_1)$을 포함한다. $a_1 < b_1$이면 $a_1$과 $\frac{a_1 + b_1}{2}$은 $[a_1, b_1)$의 서로 다른 두 원소이므로, 한 점으로 된 집합은 $\mathcal{I}$의 원소일 수 없다.

**(2)** (i) $[c_i, d_i)$들이 서로소이고 합집합이 $A$이므로 모든 실수 $x$에서 $\chi_A(x) = \sum_{i=1}^{s} \chi_{[c_i, d_i)}(x)$이다($x \in A$이면 정확히 한 항이 $1$이고, $x \notin A$이면 모든 항이 $0$이다). 계단함수의 (6)의 (iv)에 의해 $\lambda(A) = \sum_{i=1}^{s} (d_i - c_i)$이다. $\lambda(A)$는 $A$만으로 정해졌으므로 이 값은 나누는 방법에 무관하다.

(ii) 계단함수의 (7)의 (ii)에 의해 모든 $i$에서 $p_i \le q_i$이고 $[p_i, q_i) \subseteq A$이며, 이 집합들은 서로소이고 합집합이 $A$이며 $\sum_{i=1}^{\infty} (q_i - p_i) = \lambda(A)$이다. $\chi_{[p_i, q_i)}$는 계단함수이고 $[p_i, q_i) \subseteq [0, 1)$이므로 (1)의 (ii)에 의해 $[p_i, q_i) \in \mathcal{I}$이고, 계단함수의 (4)의 (iii)에 의해 $\lambda([p_i, q_i)) = q_i - p_i$이다.

(iii) 모든 실수 $x$에서 $0 \le \chi_A(x) \le \chi_{[0, 1)}(x)$이므로 계단함수의 (6)의 (ii)와 (4)의 (iii)에 의해 $0 \le \lambda(A) \le 1$이다. $A = \emptyset$이면 $\lambda(A) = 0$이고, $A \ne \emptyset$이면 (i)에 의해 $\lambda(A) \ge b_1 - a_1 > 0$이다.

**(3)** [[set-algebra-probability|집합대수와 그 위의 확률]]의 (4)를 쓴다. (2)에 의해 $\lambda([0, 1)) = 1$이고 $\lambda \ge 0$이다. $A$, $B$가 $\mathcal{I}$의 서로소인 원소이면 지시함수의 (5)에 의해 $\chi_{A \cup B} = \chi_A + \chi_B$이고, 계단함수의 (6)의 (i)에 의해 $\lambda(A \cup B) = \lambda(A) + \lambda(B)$이다. 이제 그 항목의 (b)를 보이면 된다.

$(A_n)$이 $\mathcal{I}$의 원소로 된 감소하는 집합열이고 $\bigcap_{n=1}^{\infty} A_n = \emptyset$이라 하자. $\varphi_n = \chi_{A_n}$은 계단함수이고, $A_{n+1} \subseteq A_n$이므로 모든 실수 $x$에서 $\varphi_{n+1}(x) \le \varphi_n(x)$이다. 실수 $x$를 하나 잡으면 $x \notin A_N$인 자연수 $N$이 있고, $N$ 이상인 모든 $n$에서 $A_n \subseteq A_N$이므로 $\varphi_n(x) = 0$이다. 따라서 $(\varphi_n(x))$는 $0$으로 수렴한다. [[daniell-condition-for-step-functions|감소하여 0 으로 가는 계단함수열의 적분]]의 (2)에 의해 $\lambda(A_n) = \int_{\mathbb{R}} \varphi_n$은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[맞닿은 조각을 이어 붙이기]
$A = [0, \tfrac{1}{8}) \cup [\tfrac{1}{4}, \tfrac{1}{2}) \cup [\tfrac{1}{2}, \tfrac{3}{4})$는 $\mathcal{I}$의 원소입니다. 뒤의 두 구간은 맞닿아 있으므로 $A$의 구간 조각은 $[0, \tfrac{1}{8})$과 $[\tfrac{1}{4}, \tfrac{3}{4})$ 두 개입니다. 길이를 처음 꼴로 셈하면 $\tfrac{1}{8} + \tfrac{1}{4} + \tfrac{1}{4} = \tfrac{5}{8}$이고, 구간 조각으로 셈하면 $\tfrac{1}{8} + \tfrac{1}{2} = \tfrac{5}{8}$입니다.

여집합은 $[0, 1) - A = [\tfrac{1}{8}, \tfrac{1}{4}) \cup [\tfrac{3}{4}, 1)$이고 길이는 $\tfrac{1}{8} + \tfrac{1}{4} = \tfrac{3}{8} = 1 - \tfrac{5}{8}$입니다.
:::

:::example[합집합이 구간 유한 개가 아닌 서로소인 열]
$A_n = [(\tfrac{1}{2})^n, (\tfrac{1}{2})^{n-1})$이라 하면 $A_1 = [\tfrac{1}{2}, 1)$, $A_2 = [\tfrac{1}{4}, \tfrac{1}{2})$, …은 $\mathcal{I}$의 원소로 된 서로소인 집합열입니다. $(\tfrac{1}{2})^n$이 $0$으로 수렴하므로([[geometric-sequence-limit]]) 합집합은 $U = \{x \in \mathbb{R} : 0 < x < 1\}$입니다. $U$는 $\mathcal{I}$의 원소가 아닙니다. 원소라면 첫 구간 조각의 왼쪽 끝 $a_1$이 $U$의 가장 작은 원소일 텐데, $U$에는 가장 작은 원소가 없기 때문입니다($x \in U$이면 $\tfrac{x}{2} \in U$입니다). 그래서 $U$의 길이는 이 항목에서 정해지지 않습니다.

그래도 길이의 합은 $\sum_{n=1}^{\infty} (\tfrac{1}{2})^n = 1$로 정해지고([[geometric-series|등비급수]]의 (2)), [[set-algebra-probability|집합대수와 그 위의 확률]]의 (3)의 (iv)가 말하는 대로 $1$ 이하입니다.
:::

:::counterexample[단위구간 안의 유리수 전체]
$Q = \mathbb{Q} \cap [0, 1)$은 $\mathcal{I}$의 원소가 아닙니다. $0 \in Q$이므로 원소라면 (1)의 (iv)에 의해 $a < b$인 어떤 $[a, b)$를 포함해야 합니다. 그런데 [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $a < r < b$인 유리수 $r$이 있고, [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $\sqrt{2} < n(b - r)$인 자연수 $n$이 있습니다. $x = r + \tfrac{\sqrt{2}}{n}$은 $a < x < b$인데, 유리수라면 $\sqrt{2} = n(x - r)$도 유리수가 되어([[rationals-are-dense|유리수의 조밀성]]의 (1)) $\sqrt{2}$가 무리수라는 것([[square-root-exists|제곱근의 존재]]의 (3))에 어긋납니다. 곧 $[a, b)$에는 $Q$에 들지 않는 점이 있습니다.
:::

## 확인 질문

:::check[닫힌구간 $\{x \in \mathbb{R} : \tfrac{1}{2} \le x \le \tfrac{3}{4}\}$은 $\mathcal{I}$의 원소인가?]
아닙니다. 이 집합을 $A$라 하고 $A \in \mathcal{I}$라 합시다. $\tfrac{3}{4} \in A$이므로 어떤 구간 조각 $[a_i, b_i)$가 $\tfrac{3}{4}$을 담고, $\tfrac{3}{4} < b_i$입니다. 그러면 $\tfrac{3}{4}$과 $b_i$의 가운데 점도 $A$의 원소여야 하는데 그 점은 $\tfrac{3}{4}$보다 큽니다.
:::

:::check[$\lambda(A) = 1$인 $A \in \mathcal{I}$는 무엇인가?]
$A = [0, 1)$뿐입니다. $\lambda([0, 1) - A) = 1 - \lambda(A) = 0$이므로 (2)의 (iii)에 의해 $[0, 1) - A = \emptyset$입니다. 확률이 $1$이면 전체라는 것은 이 공간의 특별한 성질이고, 다른 집합대수 확률공간에서는 성립하지 않을 수 있습니다.
:::
