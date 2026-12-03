---
title: 절대합가능한 함수와 그 합
title_en: Absolutely Summable Functions and Their Sums
aliases: [절대합가능, 절대 합, absolutely summable, summable family]
kind: definition
field: real-analysis
msc: ["40A05", "26"]
level: undergrad
summary: 집합 A 위의 실숫값 함수 f 가 절대합가능하다는 것을 |f| 의 합이 유한하다는 것으로 정의하고, 그 합을 양의 부분의 합에서 음의 부분의 합을 뺀 실수로 정한다. 유한집합 위의 합과 0 이상인 항의 합과의 일치, 선형성, 비교와 삼각부등식, 부분집합과 서로소인 합집합, 전단사로 옮기기, 서로소인 조각으로 나누어 더하기, 곱집합 위의 합의 순서 바꾸기(푸비니)와 두 합의 곱을 증명하고, ℕ 과 0 이상인 정수 전체 위에서 절대수렴하는 급수의 합과 같다는 것을 보인다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, inverse-function, function-composition, finite-set, natural-numbers-are-infinite, real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, real-function-space, sequence, series-and-partial-sums, absolute-convergence, alternating-series-test, finite-sum-of-reals, sum-of-a-series, series-indexed-from-zero, positive-and-negative-parts, extended-nonnegative-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, Definition 6.1 (p.226), Theorem 6.1 과 그 뒤 문단 (p.230), Theorem 6.2 의 증명 (p.231), 연습문제 35 (p.255)
    checked: original
    note: "출처의 Definition 6.1(p.226)은 기댓값 E(X) = Σ_{x∈Ω} x m(x) 를 'provided this sum converges absolutely' 로 정하고, 'If the above sum does not converge absolutely, then we say that X does not have an expected value' 라고 적는다. Theorem 6.1(p.230)도 'provided the series converges absolutely' 를 조건으로 둔다. 이 항목은 집합 Ω 위의 합이 '절대수렴한다'는 말을 Σ_{x∈Ω} |f(x)| < ∞ 로 정하고, 그 합을 양의 부분과 음의 부분의 합의 차로 정한다. 출처의 Theorem 6.2 의 증명(p.231)은 Σ_j Σ_k (x_j + y_k) P(X = x_j, Y = y_k) 를 두 이중 합으로 나누고 안쪽 합 Σ_k P(X = x_j, Y = y_k) 를 P(X = x_j) 로 바꾼다. 이 항목의 (3)과 (8)이 이런 계산이 맞는 조건(절대합가능)과 근거를 준다. 반례 '조건수렴하는 급수의 항은 절대합가능하지 않다'의 급수는 출처 6.1절 연습문제 35(p.255)의 교대 조화급수 1 − 1/2 + 1/3 − ⋯ 과 부호만 다른 같은 급수이고, 그 연습문제도 이 급수를 기댓값으로 삼으면 기댓값이 결과를 늘어놓는 차례에 따라 달라진다는 것을 보이라고 한다."
  - ref: lebl-basic-analysis
    loc: 2.5.1절 Definition, Proposition 2.5.5 (p.88); 2.5.4절 Absolute convergence, Definition 2.5.14 (p.92)와 그 뒤 문단 (p.93); 2.6.3절 Rearrangements, Proposition 2.6.3 (p.102), Example 2.6.4 (p.103); 2.6.4절 Multiplication of series, Theorem 2.6.5 (p.104)
    checked: original
    note: "(9)의 (i)이 쓰는 절대수렴은 출처 Definition 2.5.14(p.92)를 따른 absolute-convergence 의 것이다. 이 항목은 합을 늘어놓는 차례 없이 정하므로, 절대수렴하는 급수를 재배열해도 합이 같다는 출처 Proposition 2.6.3(p.102)의 내용이 (6)과 (9)의 (ii)에서 다시 나온다. 반례 '조건수렴하는 급수의 항은 절대합가능하지 않다'의 급수 Σ (−1)ⁿ/n 은 출처 2.5.4절(p.93)이 조건수렴하는 급수의 예로 드는 급수이고, 출처 Example 2.6.4(p.103)는 부호만 다른 교대 조화급수의 홀수 번째 항과 짝수 번째 항의 급수가 각각 양의 무한대와 음의 무한대로 발산한다고 적고 그 급수를 재배열해 아무 수로나 수렴하게 한다. 반례가 양의 부분과 음의 부분의 합이 둘 다 ∞ 라고 하는 것이 같은 사실이다. 예시 '정수 전체 위에서 음의 공비를 갖는 거듭제곱의 합'이 쓰는 등비급수의 합은 출처 Proposition 2.5.5(p.88)의 공식이다. 확인 질문 '$\\mathbb{N} \\times \\mathbb{N}$ 위에서 $(m, n)$에서의 값이 $(1/2)^m (-1/3)^n$인 함수는 절대합가능한가? 그 합은?'이 얻는 '곱의 합은 두 합의 곱'은 출처 Theorem 2.6.5(p.104, Mertens 의 정리)가 코시 곱의 급수로 얻는 결론과 같다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(기존 가산성 항목과의 겹침 확인). 자기 검토에서 공집합·발산 급수·m ≤ 0 에서 거짓이던 설명 문장 3건을 고쳤다."
added: 2026-12-02
---

:::statement
$[0, \infty]$, $[0, \infty)$와 그 계산은 [[extended-nonnegative-reals]]의 것이고, 집합 위의 $0$ 이상인 항의 합 $\sum_{x \in A} u(x)$는 [[sum-of-nonnegative-terms-over-a-set]]의 것이며, 유한집합 위의 실숫값 함수의 합은 [[sum-over-a-finite-set]]의 것이다. 실수 $t$의 양의 부분 $\max\{t, 0\}$과 음의 부분 $\max\{-t, 0\}$은 [[positive-and-negative-parts]]의 것이고 절댓값은 [[absolute-value]]의 것이다. 급수의 합의 기호 $\sum_{n=1}^{\infty}$와 0부터 번호가 붙은 수열의 급수의 합 $\sum_{n=0}^{\infty}$는 [[sum-of-a-series]]와 [[series-indexed-from-zero]]의 것이고, 절대수렴은 [[absolute-convergence]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$는 [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 것이다.

**양의 부분과 음의 부분.** $A$가 집합이고 $f : A \to \mathbb{R}$가 함수일 때, $x$에서의 값이 $|f(x)|$, $\max\{f(x), 0\}$, $\max\{-f(x), 0\}$인 함수 $A \to [0, \infty)$([[real-function-space]]의 (G))를 $|f|$, $f^+$, $f^-$로 쓴다. [[positive-and-negative-parts]]의 (1)에 의해 모든 $x \in A$에서
$$
\begin{gathered}
f(x) = f^+(x) - f^-(x), \\
|f(x)| = f^+(x) + f^-(x), \\
0 \le f^+(x) \le |f(x)|, \\
0 \le f^-(x) \le |f(x)|
\end{gathered}
$$
이다.

**절대합가능.** $f : A \to \mathbb{R}$가 $A$ 위에서 **절대합가능하다**(absolutely summable)는 것은 정확히 $\sum_{x \in A} |f(x)| < \infty$일 때이다. 이때 [[sum-of-nonnegative-terms-over-a-set]]의 (3)에 의해 $\sum_{x \in A} f^+(x)$와 $\sum_{x \in A} f^-(x)$는 $\sum_{x \in A} |f(x)|$ 이하이므로 실수이고, 실수
$$
\sum_{x \in A} f(x) = \sum_{x \in A} f^+(x) - \sum_{x \in A} f^-(x)
$$
를 $f$의 $A$ **위의 합**이라 한다. 절대합가능하지 않은 $f$에는 이 기호를 쓰지 않는다. 아래 (1)에 의해 $A$가 유한집합일 때와 $f$의 값이 모두 $0$ 이상일 때 이 기호는 앞의 두 항목의 합과 같은 수이므로 뜻이 둘이 되지 않는다. 함수가 $A$를 포함하는 집합에서 정의되어 있으면 $A$로의 제한에 대해 말하고, "$\sum_{x \in A}(x\text{에 대한 식})$"은 그 식으로 정한 함수의 합이다.

다음이 성립한다. 아래에서 $A$, $B$, $C$, $E$는 집합이고 $f$, $g$는 $A$ 위에서 절대합가능한 실숫값 함수이며 $c$는 실수이다.

1. (다른 합과의 일치)
   - (i) $A$가 유한집합이면 $A$ 위의 모든 실숫값 함수 $h$는 절대합가능하고, 이 항목의 합 $\sum_{x \in A} h(x)$는 [[sum-over-a-finite-set]]의 합과 같다.
   - (ii) 모든 $x \in A$에서 $0 \le h(x)$인 함수 $h : A \to \mathbb{R}$가 절대합가능한 것은 정확히 [[sum-of-nonnegative-terms-over-a-set]]의 합 $\sum_{x \in A} h(x)$가 $\infty$가 아닐 때이고, 이때 두 합은 같은 실수이다.
   - (iii) $A = \emptyset$이면 $A$ 위의 함수는 절대합가능하고 그 합은 $0$이다.
2. (두 $0$ 이상인 함수의 차) $u, v : A \to [0, \infty)$가 $\sum_{x \in A} u(x) < \infty$, $\sum_{x \in A} v(x) < \infty$를 만족하고 모든 $x \in A$에서 $h(x) = u(x) - v(x)$이면, $h$는 절대합가능하고 $\sum_{x \in A} h(x) = \sum_{x \in A} u(x) - \sum_{x \in A} v(x)$이다.
3. (선형성) $x$에서의 값이 $c f(x) + g(x)$, $f(x) - g(x)$인 함수는 절대합가능하고
   $$
   \begin{aligned}
   &\sum_{x \in A} \bigl(c f(x) + g(x)\bigr) \\
   &\quad = c \sum_{x \in A} f(x) + \sum_{x \in A} g(x), \\
   &\sum_{x \in A} \bigl(f(x) - g(x)\bigr) \\
   &\quad = \sum_{x \in A} f(x) - \sum_{x \in A} g(x)
   \end{aligned}
   $$
   이다. 특히 $\sum_{x \in A} c f(x) = c \sum_{x \in A} f(x)$이다.
4. (비교와 삼각부등식)
   - (i) 모든 $x \in A$에서 $f(x) \le g(x)$이면 $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$이다. 모든 $x \in A$에서 $0 \le f(x)$이면 $0 \le \sum_{x \in A} f(x)$이다.
   - (ii) $\left| \sum_{x \in A} f(x) \right| \le \sum_{x \in A} |f(x)|$이다.
   - (iii) $h : A \to \mathbb{R}$이고 $w : A \to [0, \infty)$가 $\sum_{x \in A} w(x) < \infty$이며 모든 $x \in A$에서 $|h(x)| \le w(x)$이면 $h$는 절대합가능하다.
5. (부분집합과 서로소인 합집합) $E \subseteq A$이면 $f$의 $E$로의 제한과 $A - E$로의 제한은 절대합가능하고
   $$
   \begin{aligned}
   &\sum_{x \in A} f(x) \\
   &\quad = \sum_{x \in E} f(x) + \sum_{x \in A - E} f(x)
   \end{aligned}
   $$
   이다. 모든 $x \in A - E$에서 $f(x) = 0$이면 $\sum_{x \in A} f(x) = \sum_{x \in E} f(x)$이다.
6. (전단사로 옮기기) $\varphi : B \to A$가 전단사이고 $h : A \to \mathbb{R}$이면, $h$가 $A$ 위에서 절대합가능한 것은 정확히 $h \circ \varphi$가 $B$ 위에서 절대합가능할 때이고, 이때 $\sum_{y \in B} h(\varphi(y)) = \sum_{x \in A} h(x)$이다.
7. (서로소인 조각으로 나누어 더하기) $I$가 집합, $p : A \to I$가 함수이고 $A_i = \{x \in A : p(x) = i\}$라 하자. $h : A \to \mathbb{R}$가 절대합가능한 것은 정확히
   $$
   \sum_{i \in I} \sum_{x \in A_i} |h(x)| < \infty
   $$
   일 때이다. 이때 모든 $i \in I$에서 $h$의 $A_i$로의 제한은 절대합가능하고, $i$에서의 값이 $\sum_{x \in A_i} h(x)$인 함수 $I \to \mathbb{R}$도 절대합가능하며
   $$
   \sum_{x \in A} h(x) = \sum_{i \in I} \sum_{x \in A_i} h(x)
   $$
   이다.
8. (곱집합 위의 합, 푸비니) $w : B \times C \to \mathbb{R}$가 절대합가능한 것은 정확히 $\sum_{b \in B} \sum_{d \in C} |w(b, d)| < \infty$일 때이다. 이때 모든 $b \in B$에서 $d$에서의 값이 $w(b, d)$인 함수는 $C$ 위에서 절대합가능하고, $b$에서의 값이 $\sum_{d \in C} w(b, d)$인 함수는 $B$ 위에서 절대합가능하며, $b$와 $d$의 자리를 바꾼 것도 같고
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} w(b, d) \\
   &\quad = \sum_{b \in B} \sum_{d \in C} w(b, d) \\
   &\quad = \sum_{d \in C} \sum_{b \in B} w(b, d)
   \end{aligned}
   $$
   이다. 특히 $u : B \to \mathbb{R}$와 $v : C \to \mathbb{R}$가 절대합가능하면 $(b, d)$에서의 값이 $u(b)\,v(d)$인 함수는 $B \times C$ 위에서 절대합가능하고
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} u(b)\,v(d) \\
   &\quad = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr)
   \end{aligned}
   $$
   이다.
9. (급수와의 일치)
   - (i) $h : \mathbb{N} \to \mathbb{R}$가 절대합가능한 것은 정확히 $n$번째 항이 $h(n)$인 수열의 급수가 절대수렴할 때이고, 이때 $\sum_{x \in \mathbb{N}} h(x) = \sum_{n=1}^{\infty} h(n)$이다.
   - (ii) $e : \mathbb{N} \to A$가 전단사이면, $h : A \to \mathbb{R}$가 절대합가능한 것은 정확히 $n$번째 항이 $h(e(n))$인 수열의 급수가 절대수렴할 때이고, 이때 $\sum_{x \in A} h(x) = \sum_{n=1}^{\infty} h(e(n))$이다.
   - (iii) $h : \mathbb{Z}_{\ge 0} \to \mathbb{R}$가 절대합가능한 것은 정확히 $n$에서의 값이 $|h(n)|$인 0부터 번호가 붙은 수열의 급수가 수렴할 때이고, 이때 $n$에서의 값이 $h(n)$인 0부터 번호가 붙은 수열의 급수도 수렴하며 $\sum_{x \in \mathbb{Z}_{\ge 0}} h(x) = \sum_{n=0}^{\infty} h(n)$이다.
   - (iv) $k$가 $-1$ 이상인 정수이고 $h$가 $\{n \in \mathbb{Z} : 0 \le n \le k\}$ 위의 실숫값 함수이면 $\sum_{x \in \{n \in \mathbb{Z} : 0 \le n \le k\}} h(x) = \sum_{n=0}^{k} h(n)$이다. 오른쪽은 [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합이다.
:::

:::english
$[0, \infty]$, $[0, \infty)$ and their arithmetic are as in the entry on extended nonnegative reals; sums $\sum_{x \in A} u(x)$ of nonnegative terms over a set are as in the entry of that name, and sums of real-valued functions over finite sets as in the entry on sums over a finite set. The positive part $\max\{t, 0\}$ and negative part $\max\{-t, 0\}$ of a real $t$ are as in the entry on positive and negative parts. The series sums $\sum_{n=1}^{\infty}$ and $\sum_{n=0}^{\infty}$ and absolute convergence are as in the entries on the sum of a series, on series indexed from zero, and on absolute convergence. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ is as in (10) of the entry on sums of nonnegative terms over a set.

**Positive and negative parts.** For a set $A$ and a function $f : A \to \mathbb{R}$, write $|f|$, $f^+$, $f^-$ for the functions $A \to [0, \infty)$ whose values at $x$ are $|f(x)|$, $\max\{f(x), 0\}$, $\max\{-f(x), 0\}$. By (1) of the entry on positive and negative parts, for all $x \in A$,
$$
\begin{gathered}
f(x) = f^+(x) - f^-(x), \\
|f(x)| = f^+(x) + f^-(x), \\
0 \le f^+(x) \le |f(x)|, \\
0 \le f^-(x) \le |f(x)|.
\end{gathered}
$$

**Absolute summability.** A function $f : A \to \mathbb{R}$ is **absolutely summable** on $A$ exactly when $\sum_{x \in A} |f(x)| < \infty$. In that case, by (3) of the entry on sums of nonnegative terms over a set, $\sum_{x \in A} f^+(x)$ and $\sum_{x \in A} f^-(x)$ are at most $\sum_{x \in A} |f(x)|$ and hence real, and the real number
$$
\sum_{x \in A} f(x) = \sum_{x \in A} f^+(x) - \sum_{x \in A} f^-(x)
$$
is called the **sum of $f$ over $A$**. This symbol is not used for functions that are not absolutely summable. By (1) below, when $A$ is finite and when all values of $f$ are nonnegative, this symbol is the same number as the sums of the two preceding entries, so it has only one meaning. For a function defined on a set containing $A$ we speak of its restriction to $A$, and "$\sum_{x \in A}(\text{an expression in } x)$" is the sum of the function defined by that expression.

The following hold. Below, $A$, $B$, $C$, $E$ are sets, $f$, $g$ are absolutely summable real-valued functions on $A$, and $c$ is a real number.

1. (Agreement with other sums)
   - (i) If $A$ is finite, then every real-valued function $h$ on $A$ is absolutely summable, and the sum $\sum_{x \in A} h(x)$ of this entry equals the sum from the entry on sums over a finite set.
   - (ii) A function $h : A \to \mathbb{R}$ with $0 \le h(x)$ for all $x \in A$ is absolutely summable exactly when the sum $\sum_{x \in A} h(x)$ of the entry on sums of nonnegative terms over a set is not $\infty$, and then the two sums are the same real number.
   - (iii) If $A = \emptyset$, every function on $A$ is absolutely summable with sum $0$.
2. (Difference of two nonnegative functions) If $u, v : A \to [0, \infty)$ satisfy $\sum_{x \in A} u(x) < \infty$ and $\sum_{x \in A} v(x) < \infty$, and $h(x) = u(x) - v(x)$ for all $x \in A$, then $h$ is absolutely summable and $\sum_{x \in A} h(x) = \sum_{x \in A} u(x) - \sum_{x \in A} v(x)$.
3. (Linearity) The functions with values $c f(x) + g(x)$ and $f(x) - g(x)$ at $x$ are absolutely summable, and
   $$
   \begin{aligned}
   &\sum_{x \in A} \bigl(c f(x) + g(x)\bigr) \\
   &\quad = c \sum_{x \in A} f(x) + \sum_{x \in A} g(x), \\
   &\sum_{x \in A} \bigl(f(x) - g(x)\bigr) \\
   &\quad = \sum_{x \in A} f(x) - \sum_{x \in A} g(x).
   \end{aligned}
   $$
   In particular $\sum_{x \in A} c f(x) = c \sum_{x \in A} f(x)$.
4. (Comparison and triangle inequality)
   - (i) If $f(x) \le g(x)$ for all $x \in A$, then $\sum_{x \in A} f(x) \le \sum_{x \in A} g(x)$. If $0 \le f(x)$ for all $x \in A$, then $0 \le \sum_{x \in A} f(x)$.
   - (ii) $\left| \sum_{x \in A} f(x) \right| \le \sum_{x \in A} |f(x)|$.
   - (iii) If $h : A \to \mathbb{R}$, $w : A \to [0, \infty)$ satisfies $\sum_{x \in A} w(x) < \infty$, and $|h(x)| \le w(x)$ for all $x \in A$, then $h$ is absolutely summable.
5. (Subsets and disjoint unions) If $E \subseteq A$, then the restrictions of $f$ to $E$ and to $A - E$ are absolutely summable and
   $$
   \begin{aligned}
   &\sum_{x \in A} f(x) \\
   &\quad = \sum_{x \in E} f(x) + \sum_{x \in A - E} f(x).
   \end{aligned}
   $$
   If $f(x) = 0$ for all $x \in A - E$, then $\sum_{x \in A} f(x) = \sum_{x \in E} f(x)$.
6. (Transport by a bijection) If $\varphi : B \to A$ is a bijection and $h : A \to \mathbb{R}$, then $h$ is absolutely summable on $A$ exactly when $h \circ \varphi$ is absolutely summable on $B$, and then $\sum_{y \in B} h(\varphi(y)) = \sum_{x \in A} h(x)$.
7. (Summing over disjoint pieces) Let $I$ be a set, $p : A \to I$ a function, and $A_i = \{x \in A : p(x) = i\}$. A function $h : A \to \mathbb{R}$ is absolutely summable exactly when
   $$
   \sum_{i \in I} \sum_{x \in A_i} |h(x)| < \infty.
   $$
   In that case, for every $i \in I$ the restriction of $h$ to $A_i$ is absolutely summable, the function $I \to \mathbb{R}$ with value $\sum_{x \in A_i} h(x)$ at $i$ is absolutely summable, and
   $$
   \sum_{x \in A} h(x) = \sum_{i \in I} \sum_{x \in A_i} h(x).
   $$
8. (Sums over products, Fubini) A function $w : B \times C \to \mathbb{R}$ is absolutely summable exactly when $\sum_{b \in B} \sum_{d \in C} |w(b, d)| < \infty$. In that case, for every $b \in B$ the function with value $w(b, d)$ at $d$ is absolutely summable on $C$, the function with value $\sum_{d \in C} w(b, d)$ at $b$ is absolutely summable on $B$, the same holds with the roles of $b$ and $d$ exchanged, and
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} w(b, d) \\
   &\quad = \sum_{b \in B} \sum_{d \in C} w(b, d) \\
   &\quad = \sum_{d \in C} \sum_{b \in B} w(b, d).
   \end{aligned}
   $$
   In particular, if $u : B \to \mathbb{R}$ and $v : C \to \mathbb{R}$ are absolutely summable, then the function with value $u(b)\,v(d)$ at $(b, d)$ is absolutely summable on $B \times C$ and
   $$
   \begin{aligned}
   &\sum_{(b, d) \in B \times C} u(b)\,v(d) \\
   &\quad = \Bigl(\sum_{b \in B} u(b)\Bigr)\Bigl(\sum_{d \in C} v(d)\Bigr).
   \end{aligned}
   $$
9. (Agreement with series)
   - (i) A function $h : \mathbb{N} \to \mathbb{R}$ is absolutely summable exactly when the series of the sequence with $n$-th term $h(n)$ converges absolutely, and then $\sum_{x \in \mathbb{N}} h(x) = \sum_{n=1}^{\infty} h(n)$.
   - (ii) If $e : \mathbb{N} \to A$ is a bijection, then $h : A \to \mathbb{R}$ is absolutely summable exactly when the series of the sequence with $n$-th term $h(e(n))$ converges absolutely, and then $\sum_{x \in A} h(x) = \sum_{n=1}^{\infty} h(e(n))$.
   - (iii) A function $h : \mathbb{Z}_{\ge 0} \to \mathbb{R}$ is absolutely summable exactly when the series of the sequence indexed from zero with value $|h(n)|$ at $n$ converges; then the series of the sequence indexed from zero with value $h(n)$ at $n$ also converges and $\sum_{x \in \mathbb{Z}_{\ge 0}} h(x) = \sum_{n=0}^{\infty} h(n)$.
   - (iv) If $k \ge -1$ is an integer and $h$ is a real-valued function on $\{n \in \mathbb{Z} : 0 \le n \le k\}$, then $\sum_{x \in \{n \in \mathbb{Z} : 0 \le n \le k\}} h(x) = \sum_{n=0}^{k} h(n)$, the right side being the sum of terms defined on a range from the entry on series indexed from zero.
:::

## 직관

음의 값이 섞인 함수를 집합 위에서 더할 때는 앞 항목처럼 "유한 부분집합 위의 합의 상한"을 쓸 수 없습니다. 더 많이 고를수록 합이 커진다는 성질이 깨지기 때문입니다. 그래서 값을 양의 부분과 음의 부분으로 나눕니다. 둘 다 $0$ 이상이므로 앞 항목으로 각각 더할 수 있고, 두 합이 모두 유한하면 그 차를 합으로 삼습니다. 두 합이 모두 유한하다는 것은 $|f| = f^+ + f^-$의 합이 유한하다는 것과 같습니다([[sum-of-nonnegative-terms-over-a-set]]의 (3)과 (4)). 이 조건이 절대합가능입니다.

가계부에 견줄 수 있습니다. 날짜마다 들어온 돈과 나간 돈이 있으면, 들어온 돈만 모두 더한 총수입과 나간 돈만 모두 더한 총지출을 따로 구하고 그 차를 잔액으로 삼습니다. 이 셈은 날짜를 어떤 차례로 적었는지와 상관이 없습니다. 총수입과 총지출이 모두 유한해야 차를 뺄 수 있다는 것이 절대합가능의 조건에 해당합니다. 둘 가운데 하나라도 끝이 없으면 잔액을 정하지 않습니다.

이 조건이 있으면 늘어놓는 차례를 바꾸어도((6)), 조각으로 나누어 더해도((7)), 곱집합 위에서 행마다 또는 열마다 먼저 더해도((8)) 합이 같습니다. 이 조건이 없으면 같은 수열의 항이라도 더하는 차례에 따라 급수의 합이 바뀔 수 있으므로([[riemann-rearrangement-theorem|리만 재배열 정리]]), 이 항목은 그런 함수에 합을 주지 않습니다(아래 반례).

## 성질의 증명

:::proof
[[sum-of-nonnegative-terms-over-a-set]]의 번호를 "음 아닌 합의 (4)"처럼, [[sum-over-a-finite-set]]의 번호를 "유한 합의 (4)"처럼, [[extended-nonnegative-reals]]의 번호를 "확장 실수의 (3)"처럼 쓴다. 값이 $[0, \infty)$에 있는 함수의 음 아닌 합이 실수이면, 그 합들의 덧셈은 확장 실수의 덧셈의 정의에 의해 실수의 덧셈이다.

**1의 증명.** (i) $A$가 유한이면 $|h|$의 값은 모두 실수이므로 음 아닌 합의 정의(유한집합 위의 합의 둘째 경우)와 (2)의 (i)에 의해 $\sum_A |h|$는 실수이고 $h$는 절대합가능하다. 같은 까닭으로 $\sum_A h^+$와 $\sum_A h^-$는 유한 합의 뜻의 합이고, 유한 합의 (4)의 (i)과 모든 $x$에서 $h^+(x) - h^-(x) = h(x)$인 것에 의해 $\sum_A h^+ - \sum_A h^- = \sum_A (h^+ - h^-) = \sum_A h$(유한 합의 뜻)이다.

(ii) $0 \le h(x)$이면 [[absolute-value]]의 정의와 [[positive-and-negative-parts]]의 (1)에 의해 $|h(x)| = h(x)$, $h^+(x) = h(x)$, $h^-(x) = 0$이다. 그래서 $|h| = h^+ = h$(함수로서 같음, [[real-function-space]]의 (G)의 함수의 같음)이고 절대합가능한 것은 정확히 음 아닌 합 $\sum_A h < \infty$일 때이다. 이때 음 아닌 합의 (5)에 의해 $\sum_A h^- = 0$이므로 이 항목의 합은 $\sum_A h - 0 = \sum_A h$이다.

(iii) $\emptyset$은 유한집합이므로 (i)과 유한 합의 (1)의 (ii)이다.

**2의 증명.** [[triangle-inequality|삼각부등식 항목]]의 (3)과 [[absolute-value]]의 (1)($0 \le u(x)$, $0 \le v(x)$)에 의해 $|h(x)| = |u(x) - v(x)| \le |u(x)| + |v(x)| = u(x) + v(x)$이다. 음 아닌 합의 (3)과 (4)에 의해 $\sum_A |h| \le \sum_A u + \sum_A v$이고, 오른쪽은 실수의 합이므로 확장 실수의 (2)의 (iv)에 의해 $\sum_A |h|$는 실수이다. 모든 $x$에서 $h^+(x) - h^-(x) = h(x) = u(x) - v(x)$이므로 [[real-number-arithmetic]]에 의해 $h^+(x) + v(x) = u(x) + h^-(x)$이다. 음 아닌 합의 (4)에 의해 $\sum_A h^+ + \sum_A v = \sum_A u + \sum_A h^-$이고, 네 합이 모두 실수이므로 옮겨 쓰면 $\sum_A h^+ - \sum_A h^- = \sum_A u - \sum_A v$이다.

**3의 증명.** $0 \le c$이면 모든 $x$에서 $c f(x) + g(x) = \bigl(c f^+(x) + g^+(x)\bigr) - \bigl(c f^-(x) + g^-(x)\bigr)$이고, 두 괄호는 $0$ 이상인 실수이며 음 아닌 합의 (4)에 의해 그 합은 $c \sum_A f^+ + \sum_A g^+$, $c \sum_A f^- + \sum_A g^-$로 실수이다. (2)에 의해 $cf + g$는 절대합가능하고 합은 $c(\sum_A f^+ - \sum_A f^-) + (\sum_A g^+ - \sum_A g^-) = c \sum_A f + \sum_A g$이다. $c < 0$이면 $-c > 0$이고 $c f(x) + g(x) = \bigl((-c) f^-(x) + g^+(x)\bigr) - \bigl((-c) f^+(x) + g^-(x)\bigr)$이므로 같은 방식으로 합은 $(-c)\sum_A f^- + \sum_A g^+ - (-c)\sum_A f^+ - \sum_A g^- = c \sum_A f + \sum_A g$이다. 뺄셈은 $f(x) - g(x) = \bigl(f^+(x) + g^-(x)\bigr) - \bigl(f^-(x) + g^+(x)\bigr)$에 (2)를 쓴다. 마지막 문장은 $g$ 자리에 값이 모두 $0$인 함수를 넣은 것이고, 그 함수의 합은 (1)의 (ii)와 음 아닌 합의 (5)에 의해 $0$이다.

**4의 증명.** (i) (3)에 의해 $g - f$는 절대합가능하고 그 합은 $\sum_A g - \sum_A f$이다. $g - f$의 값은 $0$ 이상이므로 (1)의 (ii)에 의해 그 합은 음 아닌 합, 곧 $[0, \infty]$의 실수인 원소이고 $0$ 이상이다. 둘째 문장은 (1)의 (ii)이다.

(ii) [[triangle-inequality|삼각부등식 항목]]의 (3), [[absolute-value]]의 (1), 음 아닌 합의 (4), 정의의 $|f(x)| = f^+(x) + f^-(x)$에 의해 $|\sum_A f^+ - \sum_A f^-| \le \sum_A f^+ + \sum_A f^- = \sum_A |f|$이다.

(iii) 음 아닌 합의 (3)에 의해 $\sum_A |h| \le \sum_A w < \infty$이다.

**5의 증명.** 음 아닌 합의 (3)에 의해 $\sum_E |f| \le \sum_A |f| < \infty$이고 $A - E$도 같다. 제한의 양의 부분은 양의 부분의 제한이고 음의 부분도 같다. $E \cap (A - E) = \emptyset$, $E \cup (A - E) = A$이므로 음 아닌 합의 (6)에 의해 $\sum_A f^{\pm} = \sum_E f^{\pm} + \sum_{A - E} f^{\pm}$이고(모두 실수), 빼면 첫 문장이 나온다. $A - E$에서 $f = 0$이면 (1)의 (ii)와 음 아닌 합의 (5)에 의해 $\sum_{A - E} f = 0$이다.

**6의 증명.** 모든 $y \in B$에서 $|h(\varphi(y))| = |h|(\varphi(y))$, $(h \circ \varphi)^{\pm}(y) = h^{\pm}(\varphi(y))$이다. 음 아닌 합의 (7)을 $|h|$, $h^+$, $h^-$에 쓰면 된다.

**7의 증명.** 음 아닌 합의 (8)을 $|h|$에 쓰면 $\sum_A |h| = \sum_{i \in I} \sum_{A_i} |h|$이므로 첫 문장이 나온다. 절대합가능이라 하자. 음 아닌 합의 (3)에 의해 $\sum_{A_i} |h| \le \sum_A |h| < \infty$이므로 각 제한은 절대합가능하다. $U(i) = \sum_{A_i} h^+$, $V(i) = \sum_{A_i} h^-$로 두면 $U, V : I \to [0, \infty)$이고 음 아닌 합의 (8)에 의해 $\sum_I U = \sum_A h^+ < \infty$, $\sum_I V = \sum_A h^- < \infty$이다. 정의에 의해 $\sum_{A_i} h = U(i) - V(i)$이므로 (2)에 의해 $i$에서의 값이 $\sum_{A_i} h$인 함수는 절대합가능하고 그 합은 $\sum_I U - \sum_I V = \sum_A h^+ - \sum_A h^- = \sum_A h$이다.

**8의 증명.** 음 아닌 합의 (9)를 $|w|$에 쓰면 첫 문장이 나온다. 절대합가능이라 하자. (7)을 $A = B \times C$, $I = B$, 첫째 성분 $p(b, d) = b$에 쓰면 조각은 $\{b\} \times C$이다. $d$에서의 값이 $(b, d)$인 전단사 $\varphi_b : C \to \{b\} \times C$와 (6)에 의해, $d$에서의 값이 $w(b, d)$인 함수는 $C$ 위에서 절대합가능하고 그 합은 $\{b\} \times C$ 위의 합과 같다. 그래서 (7)의 결론이 첫 등식과 그 앞의 두 주장이다. $(b, d)$에서의 값이 $(d, b)$인 전단사 $\psi : B \times C \to C \times B$와 $(d, b)$에서의 값이 $w(b, d)$인 함수 $w'$에 (6)을 쓰면 $w'$은 절대합가능하고 합이 같으므로, 첫 등식을 $C \times B$와 $w'$에 쓰면 둘째 등식과 자리를 바꾼 주장이 나온다. 마지막 문장: [[absolute-value]]에 의해 $|u(b) v(d)| = |u(b)|\,|v(d)|$이고, 음 아닌 합의 (9)의 마지막 문장에 의해 $\sum_{B \times C} |u(b) v(d)| = \sum_B |u| \cdot \sum_C |v|$는 실수의 곱이므로 실수이다. 첫 등식, $b$마다 $c = u(b)$로 쓴 (3)의 마지막 문장, 곱셈의 교환법칙, $c = \sum_C v$로 쓴 같은 문장에 의해 $\sum_{B \times C} u(b) v(d) = \sum_B u(b) \sum_C v = (\sum_C v)(\sum_B u)$이다.

**9의 증명.** (i) 음 아닌 합의 (10)의 (ii)를 $|h|$에 쓰면, $\sum_{\mathbb{N}} |h| < \infty$인 것은 정확히 $n$번째 항이 $|h(n)|$인 수열의 급수가 수렴할 때, 곧 [[absolute-convergence]]의 정의에 의해 $(h(n))$의 급수가 절대수렴할 때이다. 이때 그 항목의 (1)에 의해 $(h(n))$의 급수는 수렴하고, [[positive-and-negative-parts]]의 (2)에 의해 양의 부분 수열 $(h^+(n))$과 음의 부분 수열 $(h^-(n))$의 급수가 수렴하며 $\sum_{n=1}^{\infty} h(n) = \sum_{n=1}^{\infty} h^+(n) - \sum_{n=1}^{\infty} h^-(n)$이다. 음 아닌 합의 (10)의 (ii)에 의해 오른쪽의 두 급수의 합은 $\sum_{\mathbb{N}} h^+$, $\sum_{\mathbb{N}} h^-$이다.

(ii) (6)을 $\varphi = e$에 쓰고 (i)을 $h \circ e$에 쓴다.

(iii) $j$에서의 값이 $j - 1$인 전단사 $\psi : \mathbb{N} \to \mathbb{Z}_{\ge 0}$와 (6)에 의해 $h$가 절대합가능한 것은 정확히 $j$번째 항이 $h(j - 1)$인 수열 $(y_j)$가 $\mathbb{N}$ 위에서 절대합가능할 때이고, (i)에 의해 그것은 $(|y_j|)$의 급수가 수렴할 때이다. $(|y_j|)$는 $n$에서의 값이 $|h(n)|$인 0부터 번호가 붙은 수열을 한 칸 옮긴 수열이므로 [[series-indexed-from-zero]]의 정의에 의해 첫 문장이 나온다. 이때 (i)과 [[absolute-convergence]]의 (1)에 의해 $(y_j)$의 급수는 수렴하고, 같은 정의에 의해 $(h(n))_{n \ge 0}$의 급수가 수렴하며 $\sum_{n=0}^{\infty} h(n) = \sum_{j=1}^{\infty} y_j = \sum_{\mathbb{N}} y = \sum_{\mathbb{Z}_{\ge 0}} h$이다.

(iv) $K = \{n \in \mathbb{Z} : 0 \le n \le k\}$로 두면 $j$에서의 값이 $j - 1$인 함수 $\{1, \dots, k + 1\} \to K$는 전단사이다(역은 $n$에서 $n + 1$). 그래서 $K$는 원소를 $k + 1$개 갖고, 유한 합의 정의와 (1)의 (i)에 의해 $\sum_K h = \sum_{j=1}^{k+1} h(j - 1)$이다. [[series-indexed-from-zero]]의 범위에서만 정해진 항의 합의 정의에 의해 이것은 $\sum_{n=0}^{k} h(n)$이다.
:::

## 예시와 반례

:::example[정수 전체 위에서 음의 공비를 갖는 거듭제곱의 합]
$h : \mathbb{Z} \to \mathbb{R}$를 $h(x) = (-1/2)^{|x|}$로 정합니다. $x < 0$, $x = 0$, $0 < x$의 세 조각을 씁니다. $|h(x)| = (1/2)^{|x|}$이고, [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)와 [[sum-of-a-series]]의 (6)의 (iii)($r = 1/2$)에 의해 $\mathbb{N}$ 위의 $|h|$의 합은 $1$, $n$에서 $-n$으로 가는 전단사와 같은 항목의 (7)에 의해 음의 정수 위의 합도 $1$, $\{0\}$ 위의 합은 $1$입니다. 그래서 (7)의 첫 문장의 조건 $1 + 1 + 1 = 3 < \infty$가 성립하고 $h$는 절대합가능합니다. $\mathbb{N}$ 위의 합은 (9)의 (i)과 [[sum-of-a-series]]의 (6)의 (iii)($r = -1/2$, $m = 1$)에 의해 $(-1/2)/(1 + 1/2) = -1/3$이고, 음의 정수 쪽은 $n$에서 $-n$으로 가는 전단사와 (6)에 의해 같은 $-1/3$이며, $\{0\}$ 위의 합은 $1$입니다. 그래서
$$
\sum_{x \in \mathbb{Z}} \Bigl(-\frac{1}{2}\Bigr)^{|x|} = -\frac{1}{3} + 1 - \frac{1}{3} = \frac{1}{3}
$$
이고, (4)의 (ii)대로 $|1/3| \le 3$입니다.
:::

:::counterexample[조건수렴하는 급수의 항은 절대합가능하지 않다]
$n$번째 항이 $(-1)^n n^{-1}$인 수열의 급수는 [[alternating-series-test|교대급수 판정법]]의 (4)에 의해 수렴하지만 절대수렴하지 않습니다. (9)의 (i)에 의해 $n$에서의 값이 $(-1)^n n^{-1}$인 함수 $h : \mathbb{N} \to \mathbb{R}$는 절대합가능하지 않고, 이 항목은 $\sum_{x \in \mathbb{N}} h(x)$를 정하지 않습니다. 급수의 합은 $1, 2, 3, \dots$의 차례로 더한 부분합의 극한이어서 차례에 기대지만, 이 항목의 합은 차례를 쓰지 않으므로 이런 함수에는 값을 주지 않습니다. [[positive-and-negative-parts]]의 (3)에 의해 양의 부분 수열과 음의 부분 수열의 급수는 둘 다 발산하므로, [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)에 의해 $\sum_{x \in \mathbb{N}} h^+(x)$와 $\sum_{x \in \mathbb{N}} h^-(x)$는 둘 다 $\infty$입니다. 그래서 차를 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{N} \times \mathbb{N}$ 위에서 $(m, n)$에서의 값이 $(1/2)^m (-1/3)^n$인 함수는 절대합가능한가? 그 합은?]
절대합가능하고 합은 $-1/4$입니다. 절댓값은 $(1/2)^m (1/3)^n$이고, [[sum-of-nonnegative-terms-over-a-set]]의 (9)의 마지막 문장과 (10)의 (ii), [[sum-of-a-series]]의 (6)의 (iii)에 의해 그 합은 $1 \cdot (1/2) = 1/2$로 유한합니다. (8)의 마지막 문장과 (9)의 (i)에 의해 합은 $\sum_{m=1}^{\infty} (1/2)^m \cdot \sum_{n=1}^{\infty} (-1/3)^n = 1 \cdot \bigl((-1/3)/(1 + 1/3)\bigr) = -1/4$입니다.
:::

:::check[$f \le g$이고 $g$가 절대합가능하면 $f$도 절대합가능한가?]
아닙니다. $\mathbb{N}$ 위에서 $g(x) = 0$, $f(x) = -1$이면 $f \le g$이고 $g$는 절대합가능하지만, $\sum_{x \in \mathbb{N}} |f(x)| = \sum_{x \in \mathbb{N}} 1 = \infty$입니다([[sum-of-nonnegative-terms-over-a-set]]의 (11). $\mathbb{N}$은 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 1에 의해 무한집합). (4)의 (iii)처럼 $|f|$를 위에서 누르는 함수가 필요합니다.
:::
