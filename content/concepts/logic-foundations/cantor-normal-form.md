---
title: 칸토어 표준형
title_en: "Cantor Normal Form"
aliases: [칸토어 정규형, 서수의 표준형, Cantor normal form, base ω expansion]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "모든 서수는 지수가 엄격하게 작아지는 ω 의 거듭제곱에 자연수를 곱한 것들의 유한 합으로 정확히 한 가지로 적힌다는 것을 증명하고, 지수마다 계수를 주는 함수로 서수를 나타낸다."
requires: [powers-of-omega, self-pairing-set, order-type-in-a-hartogs-set, nested-hartogs-sets, finite-ordinals-and-omega, ordinal-addition, laws-of-ordinal-addition, ordinal-multiplication, ordinal-exponentiation, laws-of-ordinal-exponentiation, well-ordered-set, transfinite-induction, strictly-order-preserving-maps-on-well-ordered-sets, finite-set, mathematical-induction, partial-order]
sources:
  - ref: rathjen-goodstein-revisited
    loc: "2절 Cantor normal forms, 식 (1), p.4"
    checked: original
    note: "출처는 ε₀ 보다 작은 0 이 아닌 서수에 대하여, 첫 지수가 그 서수보다 작다는 것까지 넣어 증명 없이 적는다. 이 항목은 짝지을 수 있는 집합 X 의 모든 서수를 다루고, 첫 지수에 대해서는 그 서수 이하라는 것만 말한다."
  - ref: mathlib4-set-theory
    loc: "cantorNF, cantorNF_of_ne_zero, cantorNF_opow_mul_add, foldr_cantorNF, fst_le_log_of_mem_cantorNF, snd_pos_of_mem_cantorNF, snd_lt_of_mem_cantorNF, sortedGT_cantorNF, cantorCoeff, cantorEval_lt, cantorEval_cantorCoeff, cantorCoeff_cantorEval, SetTheory/Ordinal/CantorNormalForm.lean:83, 97, 104, 145, 155, 169, 183, 197, 228, 424, 452, 462"
    checked: original
    note: "출처는 일반의 밑 b 에 대하여 지수와 계수의 쌍의 목록을 재귀로 정하고, 계수를 주는 함수와의 대응도 증명한다. 이 항목은 밑이 ω 인 경우이고, 가장 큰 거듭제곱으로 나눈 나머지에 되풀이한다는 길은 같다. (5)는 cantorEval_cantorCoeff 와 cantorCoeff_cantorEval 에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. $H(X)$의 순서와 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한 서수 $n_X = n$과 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 합은 [[ordinal-addition|서수의 합]], 곱은 [[ordinal-multiplication|서수의 곱]], 거듭제곱은 [[ordinal-exponentiation|서수의 거듭제곱]]의 것이고, 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다.

**유한 합.** $n \ge 0$이 정수이고 $\gamma_1, \dots, \gamma_n$이 $H(X)$의 원소의 길이 $n$인 열일 때, 합 $\gamma_1 + \dots + \gamma_n$을 $n$에 대하여 재귀적으로 정한다. $n = 0$이면 $0$이고,
$$
\begin{aligned}
&\gamma_1 + \dots + \gamma_{n+1} \\
&\quad = (\gamma_1 + \dots + \gamma_n) + \gamma_{n+1}
\end{aligned}
$$
이다.

**칸토어 표준형.** $\alpha \in H(X)$라 하자. 정수 $n \ge 0$과 $H(X)$의 원소 $\beta_1 \succ \beta_2 \succ \dots \succ \beta_n$과 자연수 $c_1, \dots, c_n$에 대하여
$$
\begin{aligned}
\alpha = {}&\omega^{\beta_1} \cdot c_1 + \omega^{\beta_2} \cdot c_2 \\
&+ \dots + \omega^{\beta_n} \cdot c_n
\end{aligned}
$$
일 때, 오른쪽을 $\alpha$의 **칸토어 표준형**(Cantor normal form)이라 하고, $\beta_i$를 그 **지수**, $c_i$를 그 **계수**라 한다. $n = 0$이면 오른쪽은 $0$이다.

다음이 성립한다. (3)–(6)에서 $\alpha$의 칸토어 표준형을 위와 같이 적는다.

1. (잘라서 더하기) $0 \le k \le n$인 정수 $k$에 대하여 $\gamma_1 + \dots + \gamma_n = (\gamma_1 + \dots + \gamma_k) + (\gamma_{k+1} + \dots + \gamma_n)$이다.
2. (있고 하나뿐이다) 모든 $\alpha \in H(X)$는 칸토어 표준형을 정확히 하나 갖는다. 곧 $n$과 $\beta_i$와 $c_i$가 $\alpha$에서 하나로 정해진다. $n = 0$인 것은 정확히 $\alpha = 0$일 때이다.
3. (첫 항) $\alpha \ne 0$이면 $\beta_1$은 $\omega^\beta \preceq \alpha$인 $\beta \in H(X)$ 가운데 가장 크고, $\beta_1 \preceq \alpha$이다. $\rho = \omega^{\beta_2} \cdot c_2 + \dots + \omega^{\beta_n} \cdot c_n$이라 하면 $\alpha = \omega^{\beta_1} \cdot c_1 + \rho$이고 $\rho \prec \omega^{\beta_1} \preceq \alpha$이다.
4. (거듭제곱과의 비교) $\gamma \in H(X)$일 때, $\alpha \prec \omega^\gamma$인 것은 정확히 $\alpha$의 모든 지수가 $\gamma$보다 작을 때이다.
5. (계수 함수) $\beta \in H(X)$에 대하여, $\beta = \beta_i$이면 $\operatorname{dig}_\alpha(\beta) = c_i$, $\beta$가 $\alpha$의 지수가 아니면 $\operatorname{dig}_\alpha(\beta) = 0$으로 정한다. 함수 $f : H(X) \to \{n \in \mathbb{Z} : n \ge 0\}$ 가운데 $\{\beta \in H(X) : f(\beta) \ne 0\}$이 유한집합인 것 전체의 집합을 $\mathcal{D}(X)$라 하면, $\alpha$에 $\operatorname{dig}_\alpha$를 대응시키는 함수는 $H(X)$에서 $\mathcal{D}(X)$로의 전단사이다. $\operatorname{dig}_\alpha$를 $\alpha$의 **계수 함수**라 한다.
6. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j = j_{X,Y}$에 대하여 $j(\alpha)$의 칸토어 표준형은 지수가 $j(\beta_1), \dots, j(\beta_n)$이고 계수가 $c_1, \dots, c_n$인 것이다.
:::

:::english
Let $X$ be a self-pairing set. The order of $H(X)$, $0$, finite ordinals $n_X = n$, $\omega$, sums, products, powers and finite sets are as in the entries cited above.

For an integer $n \ge 0$ and a sequence $\gamma_1, \dots, \gamma_n$ of length $n$ in $H(X)$, the sum $\gamma_1 + \dots + \gamma_n$ is defined recursively in $n$. It is $0$ for $n = 0$, and
$$
\begin{aligned}
&\gamma_1 + \dots + \gamma_{n+1} \\
&\quad = (\gamma_1 + \dots + \gamma_n) + \gamma_{n+1}.
\end{aligned}
$$

Let $\alpha \in H(X)$. If, for an integer $n \ge 0$, elements $\beta_1 \succ \beta_2 \succ \dots \succ \beta_n$ of $H(X)$ and natural numbers $c_1, \dots, c_n$,
$$
\begin{aligned}
\alpha = {}&\omega^{\beta_1} \cdot c_1 + \omega^{\beta_2} \cdot c_2 \\
&+ \dots + \omega^{\beta_n} \cdot c_n,
\end{aligned}
$$
the right-hand side is called the **Cantor normal form** of $\alpha$, the $\beta_i$ its **exponents** and the $c_i$ its **coefficients**. For $n = 0$ the right-hand side is $0$.

The following hold. In (3)–(6) the Cantor normal form of $\alpha$ is written as above.

1. (Splitting a sum) $\gamma_1 + \dots + \gamma_n = (\gamma_1 + \dots + \gamma_k) + (\gamma_{k+1} + \dots + \gamma_n)$ for every integer $k$ with $0 \le k \le n$.
2. (Existence and uniqueness) Every $\alpha \in H(X)$ has exactly one Cantor normal form. That is, $n$, the $\beta_i$ and the $c_i$ are determined by $\alpha$. Moreover $n = 0$ exactly when $\alpha = 0$.
3. (The first term) If $\alpha \ne 0$, then $\beta_1$ is the greatest $\beta \in H(X)$ with $\omega^\beta \preceq \alpha$, and $\beta_1 \preceq \alpha$. With $\rho = \omega^{\beta_2} \cdot c_2 + \dots + \omega^{\beta_n} \cdot c_n$ we have $\alpha = \omega^{\beta_1} \cdot c_1 + \rho$ and $\rho \prec \omega^{\beta_1} \preceq \alpha$.
4. (Comparison with powers) For $\gamma \in H(X)$, $\alpha \prec \omega^\gamma$ exactly when all exponents of $\alpha$ are less than $\gamma$.
5. (Coefficient function) For $\beta \in H(X)$ put $\operatorname{dig}_\alpha(\beta) = c_i$ if $\beta = \beta_i$, and $\operatorname{dig}_\alpha(\beta) = 0$ if $\beta$ is not an exponent of $\alpha$. Let $\mathcal{D}(X)$ be the set of functions $f : H(X) \to \{n \in \mathbb{Z} : n \ge 0\}$ for which $\{\beta \in H(X) : f(\beta) \ne 0\}$ is finite. The map sending $\alpha$ to $\operatorname{dig}_\alpha$ is a bijection from $H(X)$ onto $\mathcal{D}(X)$. We call $\operatorname{dig}_\alpha$ the **coefficient function** of $\alpha$.
6. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then for the map $j = j_{X,Y}$ of the entry on enlarging the set, the Cantor normal form of $j(\alpha)$ has exponents $j(\beta_1), \dots, j(\beta_n)$ and coefficients $c_1, \dots, c_n$.
:::

## 직관

십진법으로 적은 $3052$는 $10^3 \cdot 3 + 10^1 \cdot 5 + 10^0 \cdot 2$를 줄여 적은 것입니다. $0$인 자리를 빼고 높은 자리부터 적으면 지수가 작아지는 거듭제곱의 합이 됩니다. 칸토어 표준형은 밑을 $\omega$로 바꾼 것입니다. 숫자는 $\omega$보다 작아야 하므로 자연수이고, 자리의 번호는 서수입니다. 그래서 자리가 무한히 많지만 숫자가 적힌 자리는 언제나 유한 개입니다.

찾는 방법도 십진법과 같습니다. $\alpha$에 들어가는 가장 큰 $\omega$의 거듭제곱을 찾아 몇 번 들어가는지 세고, 나머지에 같은 일을 되풀이합니다. 나머지가 매번 엄격하게 작아지므로 유한 번에 끝납니다.

한 가지가 십진법과 다릅니다. 자연수에서는 가장 높은 자리의 번호가 그 수보다 언제나 작지만, 서수에서는 첫 지수가 자기 자신과 같을 수 있습니다. $\omega^\alpha = \alpha$이면 $\alpha$의 표준형은 $\omega^\alpha \cdot 1$입니다. 그런 $\alpha$에서는 표준형이 더 간단한 서수로 쪼개 주지 않습니다. 가장 작은 그런 서수가 [[epsilon-zero|ε₀]]입니다.

## 증명

:::idea
$\alpha$를 가장 큰 $\omega$의 거듭제곱으로 나누면 몫이 자연수이고 나머지가 $\alpha$보다 작습니다. 나머지에 귀납 가정을 씁니다. 하나뿐이라는 것은 뒤의 항을 모두 더해도 $\omega^{\beta_1}$에 못 미친다는 것에서 나옵니다.
:::

:::hint
지수가 모두 $\gamma$보다 작은 항들을 유한 개 더한 것과 $\omega^\gamma$를 비교해 보세요.
:::

:::proof
"ω (n)"은 [[powers-of-omega|ω의 거듭제곱]], "합 (n)"은 [[ordinal-addition|서수의 합]], "합법칙 (n)"은 [[laws-of-ordinal-addition|서수의 합의 법칙]], "곱 (n)"은 [[ordinal-multiplication|서수의 곱]], "거듭 (n)"은 [[ordinal-exponentiation|서수의 거듭제곱]], "지수 (n)"은 [[laws-of-ordinal-exponentiation|서수의 지수법칙]]의 번호이다. $\beta_1 \succ \dots \succ \beta_n$인 $H(X)$의 원소와 자연수 $c_1, \dots, c_n$을 함께 자료라 부르고, $\omega^{\beta_1} \cdot c_1 + \dots + \omega^{\beta_n} \cdot c_n$을 그 자료의 값이라 부르자.

**1의 증명.** $k$를 정하고 $k \le n$인 $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = k$이면 둘째 괄호가 $0$이므로 합 (4)에 의해 성립한다. $n$에서 성립하면 합법칙 (1)에 의해
$$
\begin{aligned}
&(\gamma_1 + \dots + \gamma_n) + \gamma_{n+1} \\
&= (\gamma_1 + \dots + \gamma_k) \\
&\quad + \bigl((\gamma_{k+1} + \dots + \gamma_n) + \gamma_{n+1}\bigr)
\end{aligned}
$$
이므로 $n + 1$에서도 성립한다. 특히 $n \ge 1$이면 (합 (4)에 의해 $0 + \gamma_1 = \gamma_1$이므로) $\gamma_1 + \dots + \gamma_n = \gamma_1 + (\gamma_2 + \dots + \gamma_n)$이다.

**보조 사실.** 자료의 지수가 모두 $\gamma$보다 작으면 그 값은 $\omega^\gamma$보다 작다. 실제로 ω (4)에 의해 모든 항이 $\omega^{\beta_i} \cdot c_i \prec \omega^\gamma$이고, 빈 합 $0$은 거듭 (4)에 의해 $\omega^\gamma$보다 작으므로, 항의 개수에 대한 귀납법과 ω (1)에 의해 값이 $\omega^\gamma$보다 작다.

**3의 증명.** $n \ge 1$인 자료의 값이 $\alpha$라 하고 $\rho$를 진술과 같이 두자. (1)에 의해 $\alpha = \omega^{\beta_1} \cdot c_1 + \rho$이고, $\beta_2, \dots, \beta_n$이 $\beta_1$보다 작으므로 보조 사실에 의해 $\rho \prec \omega^{\beta_1}$이다. [[finite-ordinals-and-omega|유한 서수와 ω]]의 (2)와 (3)의 (i)에 의해 $0 \prec c_1 \prec \omega$이다. 그러므로 $\beta_1$, $c_1$, $\rho$는 지수 (5)에서 밑을 $\omega$, $\delta$를 $\alpha$로 둔 조건을 만족하는 한 벌이다. 지수 (5)에 의해 $\beta_1$은 $\omega^\beta \preceq \alpha$인 가장 큰 $\beta$이고 $\beta_1 \preceq \alpha$이다. 여기서 $\alpha \ne 0$인 것도 나온다.

**2의 증명.** 방금 본 것에 의해 $n \ge 1$인 자료의 값은 $0$이 아니고, $n = 0$인 자료의 값은 $0$이다. 이것이 마지막 문장이다. $\alpha$에 대한 [[transfinite-induction|초한 귀납법]]으로 $\alpha$를 값으로 갖는 자료가 정확히 하나 있다는 것을 보인다. $\alpha = 0$이면 방금 본 것에 의해 $n = 0$인 자료뿐이다.

$\alpha \ne 0$이고 $\alpha$보다 작은 서수에서는 성립한다고 하자. 지수 (5)에 의해 $\alpha = \omega^\beta \cdot \kappa + \rho$, $0 \prec \kappa \prec \omega$, $\rho \prec \omega^\beta$, $\rho \prec \alpha$인 $\beta, \kappa, \rho$가 정확히 한 벌 있고, $\kappa$는 자연수 $c$이다. 귀납 가정에 의해 $\rho$를 값으로 갖는 자료가 하나 있다. $\rho \ne 0$이면 그 첫 지수 $\beta'$은 (3)에 의해 $\omega^{\beta'} \preceq \rho \prec \omega^\beta$를 만족하므로 지수 (3)의 (i)에 의해 $\beta' \prec \beta$이다. 따라서 그 자료의 맨 앞에 $\beta$와 $c$를 덧붙인 것은 자료이고, (1)에 의해 값이 $\omega^\beta \cdot c + \rho = \alpha$이다.

$\alpha$를 값으로 갖는 다른 자료가 있다고 해도, $n \ge 1$이고 (3)의 증명에 의해 첫 지수와 첫 계수와 나머지 항의 합은 지수 (5)의 하나뿐인 $\beta$, $c$, $\rho$이다. 나머지 항들은 $\rho$를 값으로 갖는 자료이므로 귀납 가정에 의해 하나로 정해진다. 따라서 자료는 하나뿐이다.

**4의 증명.** 모든 지수가 $\gamma$보다 작으면 보조 사실에 의해 $\alpha \prec \omega^\gamma$이다. $\alpha \prec \omega^\gamma$이고 $\alpha \ne 0$이면 (3)에 의해 $\omega^{\beta_1} \preceq \alpha \prec \omega^\gamma$이므로 지수 (3)의 (i)에 의해 $\beta_1 \prec \gamma$이고, 나머지 지수는 $\beta_1$보다 작다. $\alpha = 0$이면 지수가 없다.

**5의 증명.** $\operatorname{dig}_\alpha$가 $0$이 아닌 곳은 $\alpha$의 지수 $n$개뿐이므로 $\operatorname{dig}_\alpha \in \mathcal{D}(X)$이다. $f \in \mathcal{D}(X)$라 하고 $E = \{\beta : f(\beta) \ne 0\}$이라 하자. $E$에 $H(X)$의 순서를 [[partial-order|거꾸로 한 순서]] $\succeq$를 주면 유한한 전순서집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 정렬집합이다. $E$가 원소를 $n$개 가지면 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (5)에 의해 $(\{1, \dots, n\}, \le)$에서 $(E, \succeq)$로의 순서동형사상이 있고, [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 (3)에 의해 그것은 하나뿐이다. 곧 $E$의 원소를 $\beta_1 \succ \dots \succ \beta_n$으로 늘어놓는 방법은 하나뿐이다. 따라서 지수의 집합이 $E$이고 $\beta \in E$의 계수가 $f(\beta)$인 자료는 정확히 하나 있다. 그 값을 $\alpha$라 하면 (2)에 의해 이 자료가 $\alpha$의 표준형이므로 $\operatorname{dig}_\alpha = f$이다. $\operatorname{dig}_{\alpha'} = f$이면 $\alpha'$의 표준형도 이 자료이므로 $\alpha' = \alpha$이다.

**6의 증명.** $j$는 엄격하게 순서를 지키므로(집합을 키울 때의 서수의 (2)) $j(\beta_1) \succ \dots \succ j(\beta_n)$이다. $j$는 합, 곱, 거듭제곱을 옮기고(합 (7), 곱 (10), 거듭 (7)) $j(0) = 0$, $j(c_X) = c_Y$, $j(\omega_X) = \omega_Y$이므로(유한 서수와 ω의 (5)), 항의 개수에 대한 귀납법에 의해
$$
\begin{aligned}
j(\alpha) = {}&\omega^{j(\beta_1)} \cdot c_1 \\
&+ \dots + \omega^{j(\beta_n)} \cdot c_n
\end{aligned}
$$
이다. (2)에 의해 이것이 $j(\alpha)$의 칸토어 표준형이다.
:::

## 예시와 반례

:::example[표준형으로 고치기]
$\alpha = \omega + \omega^2 \cdot 3 + \omega + 4 + \omega$라 합시다. 맨 앞의 $\omega$는 $\omega^2$ 앞에서, $4$는 $\omega$ 앞에서 사라지므로([[powers-of-omega|ω의 거듭제곱]]의 (2)) $\alpha = \omega^2 \cdot 3 + \omega + \omega = \omega^2 \cdot 3 + \omega \cdot 2$입니다. 마지막 것이 칸토어 표준형이고 지수는 $2$와 $1$, 계수는 $3$과 $2$입니다. $\operatorname{dig}_\alpha(2) = 3$, $\operatorname{dig}_\alpha(1) = 2$이고 나머지 자리의 값은 $0$입니다.
:::

:::example[유한 서수와 거듭제곱의 표준형]
자연수 $c$의 표준형은 $\omega^0 \cdot c$입니다. 항이 하나이고 지수는 $0$입니다. $\omega^\beta$의 표준형은 $\omega^\beta \cdot 1$입니다. 보통은 $\omega^0 \cdot c$를 $c$로, $\omega^\beta \cdot 1$을 $\omega^\beta$로 줄여 적습니다.
:::

:::counterexample[지수가 작아지지 않는 합]
표준형이라고 하려면 지수가 엄격하게 작아져야 합니다. $\omega + \omega^2$과 $\omega^2$은 같은 서수이고 $\omega + \omega$와 $\omega \cdot 2$도 같은 서수입니다. 두 쌍의 앞의 것은 $\omega$의 거듭제곱에 자연수를 곱한 것들의 합이지만 표준형이 아닙니다. 지수에 조건을 두지 않으면 적는 방법이 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[$\omega^{\omega}$보다 작은 서수의 표준형은 어떤 꼴인가?]
(4)에 의해 모든 지수가 $\omega$보다 작은 것, 곧 지수가 모두 유한 서수인 것입니다. 정수 $m \ge 0$에 대하여 $\omega^m \cdot a_m + \dots + \omega \cdot a_1 + a_0$에서 계수가 $0$인 항을 뺀 꼴입니다.
:::

:::check[$\operatorname{dig}_\alpha$의 값이 모든 유한 서수에서 $1$이고 나머지에서 $0$인 $\alpha$가 있는가?]
없습니다. 그런 함수는 $0$이 아닌 값을 갖는 자리가 무한히 많으므로 $\mathcal{D}(X)$에 속하지 않습니다.
:::
