---
title: 절대합가능한 스칼라값 함수와 유한 부분합
title_en: Absolutely Summable Scalar-Valued Functions and Finite Partial Sums
aliases: [스칼라값 함수의 합, 유한 부분합으로 어림하기, 순서 없는 합의 극한, summable family of scalars, unordered sum of scalars, net of finite partial sums]
kind: theorem
field: functional-analysis
msc: ["40A05", "46B45"]
level: undergrad
summary: 아무 집합 위의 실숫값 함수의 합과 복소수값 함수의 합을 하나의 말로 묶는다. 절대합가능한 함수의 합은 유한 부분집합 위의 합으로 원하는 만큼 어림할 수 있고, 그 어림이 되는 수가 있다는 것이 절대합가능의 다른 정의가 된다는 것을 증명한다.
proof: full
requires: [set, subset, set-operations, function, injective-surjective-bijective, normed-space, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, finite-set, number-of-elements-is-unique, complex-field, absolutely-summable-function, absolutely-summable-complex-function, sum-over-a-finite-set, complex-finite-sum, absolute-convergence, absolute-convergence-of-complex-series, modulus-of-complex-number, triangle-inequality, complex-triangle-inequality, subset-of-finite-set, geometric-series, alternating-series-test, harmonic-series-diverges]
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "3절 Orthonormal Bases and ℓ²-Spaces, 3.0.1, 3.0.3, p.7"
    checked: original
    note: "3.0.1 은 0 이상인 실숫값 함수의 집합 위의 합을 유한 부분집합 위의 합의 상한으로 정한다. 3.0.3 은 두 제곱합가능 함수의 곱에 대해, 유한 부분집합 위의 합이 만드는 'net' 이 포함 관계를 따라 복소수 하나로 수렴한다고 적는다. (4)와 (6)은 그 수렴을 net 이라는 말 없이 ε 과 유한 부분집합으로 적은 것이다. 출처는 그 수렴을 'the CBS inequality shows that' 이라는 말로 적고 증명을 덧붙이지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$는 [[normed-space]]의 스칼라의 약속의 것, 곧 $\mathbb{R}$이거나 $\mathbb{C}$이다. $[0, \infty)$는 [[extended-nonnegative-reals]], 집합 위의 $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set]], 유한집합과 원소의 개수 $|F|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다. $z \in \mathbb{K}$의 절댓값 $|z|$와 켤레 $\overline{z}$($\mathbb{K} = \mathbb{R}$이면 $z$ 자신)도 그 약속의 것이다. $\iota : \mathbb{R} \to \mathbb{C}$는 실수를 복소수로 옮기는 [[complex-field|복소수체]]의 함수이다.

**절대합가능과 합.** $A$가 집합이고 $f : A \to \mathbb{K}$가 함수일 때, $f$가 **절대합가능하다**는 것은 정확히 $\sum_{a \in A} |f(a)| < \infty$일 때이다. 이것은 $\mathbb{K} = \mathbb{R}$이면 [[absolutely-summable-function]]의 정의이고, $\mathbb{K} = \mathbb{C}$이면 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 정의이다. 이때 합 $\sum_{a \in A} f(a) \in \mathbb{K}$는 각각 그 항목이 정한 수이다. 두 항목의 약속대로, 더 큰 집합에서 정의된 함수는 $A$로 제한해서 말하고 절대합가능하지 않은 함수에는 합의 기호를 쓰지 않는다.

아래에서 $A$, $B$, $C$, $J$는 집합이고, $f$, $g$는 $A$에서 $\mathbb{K}$로의 절대합가능한 함수이며 $c \in \mathbb{K}$이다. $h : A \to \mathbb{K}$는 절대합가능하다고 가정하지 않은 함수이다.

1. (실수와 복소수, 유한집합)
   - (i) $u : A \to \mathbb{R}$가 절대합가능한 것은 정확히 $a$에서의 값이 $\iota(u(a))$인 함수 $A \to \mathbb{C}$가 절대합가능할 때이고, 이때 $\sum_{a \in A} \iota(u(a)) = \iota\bigl(\sum_{a \in A} u(a)\bigr)$이다. 곧 실숫값 함수의 합은 어느 쪽 $\mathbb{K}$로 읽어도 같다. $\mathbb{K} = \mathbb{R}$이고 $u$의 모든 값이 $0$ 이상이면 합 $\sum_{a \in A} u(a)$는 $0$ 이상인 항의 합과 같은 수이다.
   - (ii) $A$가 유한집합이면 모든 함수 $h : A \to \mathbb{K}$가 절대합가능하고, $\mathbb{K} = \mathbb{R}$이면 그 합은 [[sum-over-a-finite-set]]의 합이다. $n = |A|$이고 $e : \{1, \dots, n\} \to A$가 전단사이면 합은 $\sum_{k=1}^{n} h(e(k))$이다($\mathbb{K} = \mathbb{C}$이면 [[complex-finite-sum]]의 합이다). $A = \emptyset$이면 합은 $0$이고, $A = \{b\}$이면 합은 $h(b)$이다.
2. (선형성과 비교)
   - (i) $a$에서의 값이 $c f(a) + g(a)$, $\overline{f(a)}$인 함수는 절대합가능하고
     $$
     \begin{aligned}
     &\sum_{a \in A} \bigl(c f(a) + g(a)\bigr) \\
     &\quad = c \sum_{a \in A} f(a) + \sum_{a \in A} g(a), \\
     &\sum_{a \in A} \overline{f(a)} = \overline{\sum_{a \in A} f(a)}
     \end{aligned}
     $$
     이다.
   - (ii) $\bigl| \sum_{a \in A} f(a) \bigr| \le \sum_{a \in A} |f(a)|$이다.
   - (iii) $w : A \to [0, \infty)$가 $\sum_{a \in A} w(a) < \infty$이고 모든 $a \in A$에서 $|h(a)| \le w(a)$이면, $h$는 절대합가능하고 $\bigl| \sum_{a \in A} h(a) \bigr| \le \sum_{a \in A} w(a)$이다.
3. (옮기기와 나누기)
   - (i) $\varphi : B \to A$가 전단사이면, $h$가 절대합가능한 것은 정확히 $h \circ \varphi$가 절대합가능할 때이고, 이때 $\sum_{b \in B} h(\varphi(b)) = \sum_{a \in A} h(a)$이다.
   - (ii) $E \subseteq A$이면 $f$는 $E$와 $A - E$ 위에서 절대합가능하고 $\sum_{a \in A} f(a) = \sum_{a \in E} f(a) + \sum_{a \in A - E} f(a)$이다. 모든 $a \in A - E$에서 $f(a) = 0$이면 $\sum_{a \in A} f(a) = \sum_{a \in E} f(a)$이다.
   - (iii) $p : A \to J$가 함수이고 $A_j = \{a \in A : p(a) = j\}$라 하자. $h$가 절대합가능한 것은 정확히 $\sum_{j \in J} \sum_{a \in A_j} |h(a)| < \infty$일 때이다. 이때 $h$는 모든 $A_j$ 위에서 절대합가능하고, $j$에서의 값이 $\sum_{a \in A_j} h(a)$인 함수도 절대합가능하며, $\sum_{a \in A} h(a) = \sum_{j \in J} \sum_{a \in A_j} h(a)$이다.
4. (유한 부분집합으로 어림하기)
   - (i) $E \subseteq A$이면
     $$
     \begin{aligned}
     &\Bigl| \sum_{a \in A} f(a) - \sum_{a \in E} f(a) \Bigr| \\
     &\quad \le \sum_{a \in A - E} |f(a)|
     \end{aligned}
     $$
     이다.
   - (ii) 모든 실수 $\varepsilon > 0$에 대하여 다음을 만족하는 유한집합 $F_0 \subseteq A$가 있다. $F_0 \subseteq E \subseteq A$인 모든 집합 $E$에서
     $$
     \begin{aligned}
     &\sum_{a \in A - E} |f(a)| < \varepsilon, \\
     &\Bigl| \sum_{a \in A} f(a) - \sum_{a \in E} f(a) \Bigr| < \varepsilon
     \end{aligned}
     $$
     이다. 특히 $F_0$을 포함하는 모든 유한집합 $F \subseteq A$에서 그렇다.
5. (유한 부분합의 유계성) $h$가 절대합가능한 것은 정확히, $A$의 모든 유한 부분집합 $F$에서 $\bigl| \sum_{a \in F} h(a) \bigr| \le M$인 실수 $M$이 있을 때이다. 그런 $M$이 있으면 $\mathbb{K} = \mathbb{R}$일 때 $\sum_{a \in A} |h(a)| \le 2M$이고, $\mathbb{K} = \mathbb{C}$일 때 $\sum_{a \in A} |h(a)| \le 4M$이다.
6. (합을 정하는 조건) $s \in \mathbb{K}$라 하자. $h$가 절대합가능하고 $\sum_{a \in A} h(a) = s$인 것은 정확히 다음이 성립할 때이다. 모든 실수 $\varepsilon > 0$에 대하여 유한집합 $F_0 \subseteq A$가 있어, $F_0 \subseteq F \subseteq A$인 모든 유한집합 $F$에서 $\bigl| \sum_{a \in F} h(a) - s \bigr| < \varepsilon$이다.
7. (큰 값은 유한 개) 실수 $r > 0$에 대하여 $\{a \in A : |f(a)| \ge r\}$는 유한집합이고, 그 원소의 개수를 $n$이라 하면 $n r \le \sum_{a \in A} |f(a)|$이다.
8. (곱집합)
   - (i) 함수 $t : B \times C \to \mathbb{K}$가 절대합가능한 것은 정확히 $\sum_{b \in B} \sum_{d \in C} |t(b, d)| < \infty$일 때이다. 이때 아래의 안쪽 합과 바깥쪽 합은 모두 절대합가능한 함수의 합이고
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} t(b, d) \\
     &\quad = \sum_{b \in B} \sum_{d \in C} t(b, d) \\
     &\quad = \sum_{d \in C} \sum_{b \in B} t(b, d)
     \end{aligned}
     $$
     이다.
   - (ii) $u : B \to \mathbb{K}$와 $v : C \to \mathbb{K}$가 절대합가능하면 $(b, d)$에서의 값이 $u(b)\,v(d)$인 함수는 절대합가능하고 그 합은 $\bigl(\sum_{b \in B} u(b)\bigr)\bigl(\sum_{d \in C} v(d)\bigr)$이다.
9. (급수) $e : \mathbb{N} \to A$가 전단사이면, $h$가 절대합가능한 것은 정확히 $n$번째 항이 $h(e(n))$인 급수가 절대수렴할 때이고, 이때 $\sum_{a \in A} h(a) = \sum_{n=1}^{\infty} h(e(n))$이다. 절대수렴은 $\mathbb{K} = \mathbb{R}$이면 [[absolute-convergence]], $\mathbb{K} = \mathbb{C}$이면 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 것이다. 특히 $A = \mathbb{N}$이면 $\sum_{a \in \mathbb{N}} h(a) = \sum_{n=1}^{\infty} h(n)$이다.
:::

:::english
$\mathbb{K}$ is as in the convention on scalars in the entry on normed spaces, that is, $\mathbb{R}$ or $\mathbb{C}$. The set $[0, \infty)$, sums of nonnegative terms over a set, finite sets and the number of elements $|F|$ are those of the corresponding entries. For $z \in \mathbb{K}$, the absolute value $|z|$ and the conjugate $\overline{z}$ (equal to $z$ itself if $\mathbb{K} = \mathbb{R}$) are also as in that convention. The function $\iota : \mathbb{R} \to \mathbb{C}$ is the one from the entry on the field of complex numbers that turns a real number into a complex number.

**Absolute summability and the sum.** Let $A$ be a set and $f : A \to \mathbb{K}$ a function. Then $f$ is **absolutely summable** if and only if $\sum_{a \in A} |f(a)| < \infty$. This is the definition in the entry on absolutely summable functions if $\mathbb{K} = \mathbb{R}$, and the definition in the entry on sums of complex-valued functions if $\mathbb{K} = \mathbb{C}$. The sum $\sum_{a \in A} f(a) \in \mathbb{K}$ is then the number defined in that entry. As agreed in both entries, a function defined on a larger set is restricted to $A$, and the summation sign is not used for functions that are not absolutely summable.

Below, $A$, $B$, $C$, $J$ are sets, $f$ and $g$ are absolutely summable functions from $A$ to $\mathbb{K}$, and $c \in \mathbb{K}$. The function $h : A \to \mathbb{K}$ is not assumed to be absolutely summable.

1. (Real and complex, finite sets)
   - (i) A function $u : A \to \mathbb{R}$ is absolutely summable if and only if the function $A \to \mathbb{C}$ with value $\iota(u(a))$ at $a$ is, and then $\sum_{a \in A} \iota(u(a)) = \iota\bigl(\sum_{a \in A} u(a)\bigr)$. That is, the sum of a real-valued function is the same whichever $\mathbb{K}$ is used to read it. If $\mathbb{K} = \mathbb{R}$ and all values of $u$ are at least $0$, then $\sum_{a \in A} u(a)$ is the same number as the sum of nonnegative terms.
   - (ii) If $A$ is finite, every function $h : A \to \mathbb{K}$ is absolutely summable, and if $\mathbb{K} = \mathbb{R}$ its sum is the sum over a finite set. If $n = |A|$ and $e : \{1, \dots, n\} \to A$ is a bijection, the sum is $\sum_{k=1}^{n} h(e(k))$ (a finite sum of complex numbers if $\mathbb{K} = \mathbb{C}$). If $A = \emptyset$ the sum is $0$, and if $A = \{b\}$ the sum is $h(b)$.
2. (Linearity and comparison)
   - (i) The functions with values $c f(a) + g(a)$ and $\overline{f(a)}$ at $a$ are absolutely summable, and
     $$
     \begin{aligned}
     &\sum_{a \in A} \bigl(c f(a) + g(a)\bigr) \\
     &\quad = c \sum_{a \in A} f(a) + \sum_{a \in A} g(a), \\
     &\sum_{a \in A} \overline{f(a)} = \overline{\sum_{a \in A} f(a)}.
     \end{aligned}
     $$
   - (ii) $\bigl| \sum_{a \in A} f(a) \bigr| \le \sum_{a \in A} |f(a)|$.
   - (iii) If $w : A \to [0, \infty)$ satisfies $\sum_{a \in A} w(a) < \infty$ and $|h(a)| \le w(a)$ for all $a \in A$, then $h$ is absolutely summable and $\bigl| \sum_{a \in A} h(a) \bigr| \le \sum_{a \in A} w(a)$.
3. (Transport and splitting)
   - (i) If $\varphi : B \to A$ is a bijection, then $h$ is absolutely summable if and only if $h \circ \varphi$ is, and then $\sum_{b \in B} h(\varphi(b)) = \sum_{a \in A} h(a)$.
   - (ii) If $E \subseteq A$, then $f$ is absolutely summable over $E$ and over $A - E$, and $\sum_{a \in A} f(a) = \sum_{a \in E} f(a) + \sum_{a \in A - E} f(a)$. If $f(a) = 0$ for all $a \in A - E$, then $\sum_{a \in A} f(a) = \sum_{a \in E} f(a)$.
   - (iii) Let $p : A \to J$ be a function and $A_j = \{a \in A : p(a) = j\}$. Then $h$ is absolutely summable if and only if $\sum_{j \in J} \sum_{a \in A_j} |h(a)| < \infty$. In that case $h$ is absolutely summable over every $A_j$, the function with value $\sum_{a \in A_j} h(a)$ at $j$ is absolutely summable, and $\sum_{a \in A} h(a) = \sum_{j \in J} \sum_{a \in A_j} h(a)$.
4. (Approximation by finite subsets)
   - (i) If $E \subseteq A$, then
     $$
     \begin{aligned}
     &\Bigl| \sum_{a \in A} f(a) - \sum_{a \in E} f(a) \Bigr| \\
     &\quad \le \sum_{a \in A - E} |f(a)|.
     \end{aligned}
     $$
   - (ii) For every real $\varepsilon > 0$ there is a finite set $F_0 \subseteq A$ with the following property. For every set $E$ with $F_0 \subseteq E \subseteq A$,
     $$
     \begin{aligned}
     &\sum_{a \in A - E} |f(a)| < \varepsilon, \\
     &\Bigl| \sum_{a \in A} f(a) - \sum_{a \in E} f(a) \Bigr| < \varepsilon.
     \end{aligned}
     $$
     In particular this holds for every finite set $F \subseteq A$ containing $F_0$.
5. (Bounded finite partial sums) The function $h$ is absolutely summable if and only if there is a real number $M$ with $\bigl| \sum_{a \in F} h(a) \bigr| \le M$ for every finite subset $F$ of $A$. If $M$ is such a number, then $\sum_{a \in A} |h(a)| \le 2M$ when $\mathbb{K} = \mathbb{R}$, and $\sum_{a \in A} |h(a)| \le 4M$ when $\mathbb{K} = \mathbb{C}$.
6. (A condition that determines the sum) Let $s \in \mathbb{K}$. Then $h$ is absolutely summable with $\sum_{a \in A} h(a) = s$ if and only if the following holds. For every real $\varepsilon > 0$ there is a finite set $F_0 \subseteq A$ such that $\bigl| \sum_{a \in F} h(a) - s \bigr| < \varepsilon$ for every finite set $F$ with $F_0 \subseteq F \subseteq A$.
7. (Only finitely many large values) For a real number $r > 0$ the set $\{a \in A : |f(a)| \ge r\}$ is finite, and if $n$ is the number of its elements, then $n r \le \sum_{a \in A} |f(a)|$.
8. (Products of sets)
   - (i) A function $t : B \times C \to \mathbb{K}$ is absolutely summable if and only if $\sum_{b \in B} \sum_{d \in C} |t(b, d)| < \infty$. In that case all inner and outer sums below are sums of absolutely summable functions, and
     $$
     \begin{aligned}
     &\sum_{(b, d) \in B \times C} t(b, d) \\
     &\quad = \sum_{b \in B} \sum_{d \in C} t(b, d) \\
     &\quad = \sum_{d \in C} \sum_{b \in B} t(b, d).
     \end{aligned}
     $$
   - (ii) If $u : B \to \mathbb{K}$ and $v : C \to \mathbb{K}$ are absolutely summable, then the function with value $u(b)\,v(d)$ at $(b, d)$ is absolutely summable and its sum is $\bigl(\sum_{b \in B} u(b)\bigr)\bigl(\sum_{d \in C} v(d)\bigr)$.
9. (Series) If $e : \mathbb{N} \to A$ is a bijection, then $h$ is absolutely summable if and only if the series with $n$th term $h(e(n))$ converges absolutely, and then $\sum_{a \in A} h(a) = \sum_{n=1}^{\infty} h(e(n))$. Absolute convergence is that of real series if $\mathbb{K} = \mathbb{R}$ and that of complex series if $\mathbb{K} = \mathbb{C}$. In particular, if $A = \mathbb{N}$, then $\sum_{a \in \mathbb{N}} h(a) = \sum_{n=1}^{\infty} h(n)$.
:::

## 직관

수열공간을 다룰 때는 좌표의 번호로 자연수만 쓰지 않습니다. 아무 집합이나 번호로 쓰고, 좌표는 실수일 때도 복소수일 때도 있습니다. 실숫값 함수의 합과 복소수값 함수의 합은 앞에서 따로 정했습니다. 이 항목은 둘을 $\mathbb{K}$라는 한 글자로 묶어, 뒤에서 같은 증명을 두 번 쓰지 않게 합니다. (1), (2), (3), (8), (9)는 두 항목의 성질을 나란히 옮긴 것입니다.

새로 얻는 것은 (4)부터 (7)까지입니다. 가계부의 항목이 아무리 많아도 총지출이 유한하면, 큰 지출 몇 개만 더해 총액에 얼마든지 가까이 갈 수 있습니다. 그 몇 개를 담은 묶음이 $F_0$입니다. 여기에 다른 항목을 아무렇게나 더 넣어도 이미 남은 지출이 적으므로 어림은 나빠지지 않습니다. 이것이 (4)이고, 무한한 합에 관한 물음을 유한한 합의 물음으로 바꾸는 도구입니다.

(6)은 거꾸로 읽는 말입니다. 유한한 묶음을 키워 갈 때 부분합이 어떤 수에 자리를 잡으면, 그 함수는 저절로 절대합가능하고 그 수가 합입니다. 값이 실수라면, 양수만 골라 담은 묶음과 음수만 골라 담은 묶음의 합이 모두 유계여야 하기 때문입니다. 급수에서는 항의 차례가 정해져 있어 양수와 음수가 번갈아 상쇄될 수 있지만, 묶음에는 차례가 없으므로 그런 상쇄에 기댈 수 없습니다.

## 증명

아래에서 "음이 아닌 합 (n)"은 [[sum-of-nonnegative-terms-over-a-set]], "실수 (n)"은 [[absolutely-summable-function]], "복소수 (n)"은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 번호이다.

:::idea
(1)–(3), (8), (9)는 실수와 복소수의 두 항목에서 옮긴다. (4)는 절댓값의 합이 유한 부분합의 상한이라는 정의에서 나온다. (5)는 값이 양수인 곳과 음수인 곳을 따로 모으면 절댓값의 합이 두 부분합의 차가 된다는 것이고, (6)은 (4)와 (5)를 합친 것이다.
:::

:::hint
(4)에서 $T = \sum_{a \in A} |f(a)|$로 두고, 유한 부분집합 위의 합이 $T - \varepsilon$보다 커지게 $F_0$을 잡아 보세요.
:::

:::hint
(5)에서 $\mathbb{K} = \mathbb{R}$이면 유한집합 $F$를 $h(a) > 0$인 부분과 나머지로 나눕니다. $\mathbb{K} = \mathbb{C}$이면 실수부와 허수부를 봅니다.
:::

:::hint
(6)의 조건에서 (5)의 $M$을 찾으려면, 아무 유한집합 $F$의 합을 $F \cup F_0$ 위의 합에서 $F_0 - F$ 위의 합을 뺀 것으로 적어 보세요.
:::

:::proof
**1의 증명.** (i) 첫 문장은 복소수 (1)의 (ii)이고, 마지막 문장은 실수 (1)의 (ii)이다. (ii) $\mathbb{K} = \mathbb{R}$이면 실수 (1)의 (i)과 (iii), 그리고 [[sum-over-a-finite-set]]의 정의와 (1)의 (iii)이다. $\mathbb{K} = \mathbb{C}$이면 복소수 (1)의 (iii)이다.

**2의 증명.** (i) $\mathbb{K} = \mathbb{R}$이면 실수 (3)이고, $\overline{f(a)} = f(a)$이므로 켤레에 대한 것은 더 보일 것이 없다. $\mathbb{K} = \mathbb{C}$이면 복소수 (2)이다. (ii) 실수 (4)의 (ii)와 복소수 (3)의 (i)이다. (iii) $\mathbb{K} = \mathbb{C}$이면 복소수 (3)의 (ii)이다. $\mathbb{K} = \mathbb{R}$이면 실수 (4)의 (iii)에 의해 $h$는 절대합가능하고, (ii)와 음이 아닌 합 (3)에 의해 $\bigl| \sum_{a \in A} h(a) \bigr| \le \sum_{a \in A} |h(a)| \le \sum_{a \in A} w(a)$이다.

**3의 증명.** $\mathbb{K} = \mathbb{R}$이면 차례로 실수 (6), (5), (7)이고, $\mathbb{K} = \mathbb{C}$이면 차례로 복소수 (4), (5)의 (i), (5)의 (ii)이다.

**4의 증명.** (i) (3)의 (ii)에 의해 왼쪽은 $\bigl| \sum_{a \in A - E} f(a) \bigr|$이고, (2)의 (ii)를 집합 $A - E$에 쓰면 된다.

(ii) $T = \sum_{a \in A} |f(a)|$로 두면 $T$는 $0$ 이상인 실수이다. $T < \varepsilon$이면 $F_0 = \emptyset$으로 둔다. $T \ge \varepsilon$이면 $0 \le T - \varepsilon < T$이므로 음이 아닌 합 (2)의 (iv)에 의해 $T - \varepsilon < \sum_{a \in F_0} |f(a)|$인 유한집합 $F_0 \subseteq A$가 있다. 어느 경우에나 $\sum_{a \in F_0} |f(a)| > T - \varepsilon$이다. (3)의 (ii)를 함수 $|f|$에 쓰면
$$
\begin{aligned}
&\sum_{a \in A - F_0} |f(a)| \\
&\quad = T - \sum_{a \in F_0} |f(a)| < \varepsilon
\end{aligned}
$$
이다. $F_0 \subseteq E \subseteq A$이면 $A - E \subseteq A - F_0$이므로 음이 아닌 합 (3)에 의해 $\sum_{a \in A - E} |f(a)| \le \sum_{a \in A - F_0} |f(a)| < \varepsilon$이다. 둘째 부등식은 (i)에서 나온다.

**5의 증명.** $h$가 절대합가능하면 $M = \sum_{a \in A} |h(a)|$로 둔다. 유한집합 $F \subseteq A$에서 (2)의 (ii)와 음이 아닌 합 (2)의 (ii)에 의해 $\bigl| \sum_{a \in F} h(a) \bigr| \le \sum_{a \in F} |h(a)| \le M$이다.

거꾸로 그런 $M$이 있다고 하자. 먼저 $\mathbb{K} = \mathbb{R}$이라 하자. $F \subseteq A$가 유한집합이면 $P = \{a \in F : h(a) > 0\}$으로 둔다. $a \in P$이면 $|h(a)| = h(a)$이고 $a \in F - P$이면 $|h(a)| = -h(a)$이므로, (3)의 (ii)와 (2)의 (i)에 의해
$$
\begin{aligned}
&\sum_{a \in F} |h(a)| \\
&\quad = \sum_{a \in P} h(a) - \sum_{a \in F - P} h(a) \\
&\quad \le M + M = 2M
\end{aligned}
$$
이다($P$와 $F - P$는 $A$의 유한 부분집합이다). $F$는 임의의 유한 부분집합이므로 음이 아닌 합 (2)의 (iii)에 의해 $\sum_{a \in A} |h(a)| \le 2M$이다.

$\mathbb{K} = \mathbb{C}$라 하자. 유한집합 $F \subseteq A$에서 복소수 (1)의 (i)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (6)에 의해 $\bigl| \sum_{a \in F} \operatorname{Re} h(a) \bigr| = \bigl| \operatorname{Re} \sum_{a \in F} h(a) \bigr| \le M$이고, 허수부도 같다. 그러므로 실수의 경우에 의해 $\sum_{a \in A} |\operatorname{Re} h(a)| \le 2M$이고 $\sum_{a \in A} |\operatorname{Im} h(a)| \le 2M$이다. 모든 $a$에서 $|h(a)| \le |\operatorname{Re} h(a)| + |\operatorname{Im} h(a)|$이므로 음이 아닌 합 (3), (4)에 의해 $\sum_{a \in A} |h(a)| \le 4M$이다.

**6의 증명.** $h$가 절대합가능하고 합이 $s$이면 조건은 (4)의 (ii)이다.

거꾸로 조건이 성립한다고 하자. $\varepsilon = 1$에 대한 유한집합을 $F_1$이라 하고 $M = |s| + 1 + \sum_{a \in F_1} |h(a)|$로 둔다. $F \subseteq A$가 유한집합이면 $F \cup F_1$은 $F_1$을 포함하는 유한집합이고([[sum-over-a-finite-set]]의 (5)의 (iv)), $F_1 - F$는 $F \cup F_1$에서 $F$를 뺀 것이므로 (3)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{a \in F} h(a) \\
&\quad = \sum_{a \in F \cup F_1} h(a) - \sum_{a \in F_1 - F} h(a)
\end{aligned}
$$
이다. 첫 항의 절댓값은 $|s| + 1$ 이하이고, 둘째 항의 절댓값은 (2)의 (ii)와 음이 아닌 합 (3)에 의해 $\sum_{a \in F_1} |h(a)|$ 이하이다. 따라서 삼각부등식([[triangle-inequality]], [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2))에 의해 $\bigl| \sum_{a \in F} h(a) \bigr| \le M$이고, (5)에 의해 $h$는 절대합가능하다.

$S = \sum_{a \in A} h(a)$라 하자. $\varepsilon > 0$이 주어지면 가정에서 얻은 유한집합 $F_0$과 (4)의 (ii)에서 얻은 유한집합 $F_0'$의 합집합을 $F$라 한다. $F$는 둘을 모두 포함하는 $A$의 유한 부분집합이므로
$$
\begin{aligned}
|S - s| &\le \Bigl| S - \sum_{a \in F} h(a) \Bigr| \\
&\qquad + \Bigl| \sum_{a \in F} h(a) - s \Bigr| \\
&< 2\varepsilon
\end{aligned}
$$
이다. $|S - s| > 0$이면 $\varepsilon = |S - s|/2$에서 $|S - s| < |S - s|$가 되어 모순이다. 따라서 $S = s$이다.

**7의 증명.** $D = \{a \in A : |f(a)| \ge r\}$, $T = \sum_{a \in A} |f(a)|$로 둔다. (4)의 (ii)를 $\varepsilon = r$로 쓰면 $\sum_{a \in A - F_0} |f(a)| < r$인 유한집합 $F_0 \subseteq A$가 있다. $b \in A - F_0$이면 음이 아닌 합 (2)의 (ii)에 의해 $|f(b)| < r$이므로 $b \notin D$이다. 곧 $D \subseteq F_0$이고, 유한집합의 부분집합 $D$는 유한집합이다([[subset-of-finite-set]]). 값이 모두 $r$인 $D$ 위의 함수의 합은 $n r$이므로([[sum-over-a-finite-set]]의 (4)의 (iv)), 음이 아닌 합 (3)에 의해
$$
\begin{aligned}
n r &= \sum_{a \in D} r \le \sum_{a \in D} |f(a)| \\
&\le T
\end{aligned}
$$
이다.

**8의 증명.** (i) 실수 (8)과 복소수 (6)의 (i)이다. (ii) 실수 (8)의 마지막 문장과 복소수 (6)의 (ii)이다.

**9의 증명.** 실수 (9)의 (ii)와 복소수 (7)의 (ii)이다. $A = \mathbb{N}$이고 $e$가 항등함수이면 마지막 문장이다.
:::

## 예시와 반례

:::example[모든 실수를 번호로 쓰는 합]
$f : \mathbb{R} \to \mathbb{R}$를 $x$가 자연수이면 $f(x) = 2^{-x}$, 아니면 $f(x) = 0$으로 정합시다. 번호의 집합은 실수 전체이지만 (3)의 (ii)에 의해 $\mathbb{N}$ 위의 합만 보면 되고, (9)와 [[geometric-series]]의 (2)에 의해 합은 $1$입니다. $\varepsilon = 1/100$이면 $F_0 = \{1, 2, \dots, 7\}$로 충분합니다. 남은 합이 $2^{-7} = 1/128$이기 때문입니다. $F_0$에 $\sqrt{2}$나 $-3$이나 $20$을 더 넣어도 어림은 나빠지지 않습니다. $r = 1/10$으로 (7)을 확인하면 $|f(x)| \ge 1/10$인 $x$는 $1, 2, 3$의 세 개이고 $3 \cdot \frac{1}{10} \le 1$입니다.
:::

:::example[부분합의 유계와 절댓값의 합]
$A = \{1, 2, 3, 4\}$이고 $h$의 값이 차례로 $1, i, -1, -i$라 합시다. 부분집합 $F$ 위의 합 가운데 절댓값이 가장 큰 것은 $1 + i$, $i - 1$, $-1 - i$, $1 - i$이고 그 절댓값은 모두 $\sqrt{2}$입니다. 그러므로 (5)에서 $M = \sqrt{2}$로 둘 수 있고, $\sum_{a \in A} |h(a)| = 4$는 $4M = 4\sqrt{2}$ 이하입니다. 한편 $A = \{1, 2\}$에서 값이 $1$, $-1$인 실숫값 함수는 $M = 1$로 둘 수 있고 절댓값의 합이 $2 = 2M$입니다. 실수일 때의 $2M$은 더 줄일 수 없습니다.
:::

:::counterexample[차례를 정해야만 있는 합]
$h : \mathbb{N} \to \mathbb{R}$를 $h(n) = (-1)^{n+1}/n$으로 정합시다. 차례대로 더한 급수는 수렴합니다([[alternating-series-test|교대급수 판정법]]). 그러나 홀수만 모은 유한집합 $F = \{1, 3, \dots, 2m - 1\}$ 위의 합은
$$
\begin{aligned}
\sum_{k=1}^{m} \frac{1}{2k - 1} &\ge \sum_{k=1}^{m} \frac{1}{2k} \\
&= \frac{1}{2} \sum_{k=1}^{m} \frac{1}{k}
\end{aligned}
$$
이고, 조화급수의 부분합은 유계가 아닙니다([[harmonic-series-diverges]]의 (3)). 그러므로 (5)에 의해 $h$는 절대합가능하지 않고, (6)의 조건을 만족하는 수 $s$도 없습니다. 급수의 합은 (6)의 뜻으로 자리를 잡은 수가 아니라, 정해진 차례로 더할 때만 나오는 수입니다.
:::

## 확인 질문

:::check[(6)의 조건을 "모든 $\varepsilon > 0$에 대하여 $\bigl| \sum_{a \in F} h(a) - s \bigr| < \varepsilon$인 유한집합 $F$가 있다"로 바꾸어도 되는가?]
안 됩니다. $A = \{1\}$이고 $h(1) = 5$라 합시다. $s = 5$는 $F = \{1\}$로 바뀐 조건을 만족하지만, $s = 0$도 $F = \emptyset$으로 만족합니다. 바뀐 조건은 수를 하나로 정하지 못합니다. $F_0$을 포함하는 **모든** 유한집합 $F$에서 가깝다는 것이 필요합니다.
:::

:::check[무한집합 $A$ 위에서 값이 모두 같은 함수가 절대합가능하면 그 값은 무엇인가?]
$0$입니다. 값이 $c \ne 0$이면 $r = |c|$일 때 $\{a \in A : |f(a)| \ge r\}$가 $A$ 전체이므로, (7)에 의해 $A$가 유한집합이어야 합니다. $A$가 자연수의 집합보다 훨씬 큰 집합이어도 이 논법은 그대로입니다.
:::
