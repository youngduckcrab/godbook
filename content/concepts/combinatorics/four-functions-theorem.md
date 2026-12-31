---
title: 네 함수 정리
title_en: Four Functions Theorem
aliases: [알스베데–데이킨 부등식, 알스베데–다이킨 부등식, 사함수 정리, Ahlswede–Daykin inequality, four functions theorem]
kind: theorem
field: combinatorics
msc: ["05D05", "60E15"]
level: undergrad
summary: 유한집합의 부분집합에서 정의된 0 이상인 네 함수가 교집합과 합집합에 대한 곱의 부등식을 만족하면, 네 함수의 합도 같은 꼴의 부등식을 만족한다. 두 값만 갖는 배열의 최소와 최대에 대해서도 같다.
requires: [set-operations, power-set, number-of-functions, finite-set, adding-or-removing-an-element, mathematical-induction, sum-over-a-finite-set, order-properties-of-reals, real-number-arithmetic, absolute-value, indicator-function]
proof: full
sources:
  - ref: mathlib4-four-functions
    loc: "보조정리 ineq (FourFunctions.lean:74), collapse_modular (FourFunctions.lean:151), Finset.four_functions_theorem (FourFunctions.lean:267), four_functions_theorem_aux (FourFunctions.lean:291), four_functions_theorem (FourFunctions.lean:305), Finset.le_card_infs_mul_card_sups (FourFunctions.lean:340), four_functions_theorem_univ (FourFunctions.lean:348)"
    checked: original
    note: "출처는 분배격자의 유한 부분집합 두 개 위의 합으로 진술하고, 멱집합의 경우로 돌린 다음 원소 하나씩 귀납한다. 이 항목은 멱집합 전체의 합만 다루고(출처의 four_functions_theorem_univ 에 해당), 원소 하나인 경우의 부등식과 원소를 하나 줄이는 귀납은 출처와 같은 방법이다. (3)은 (2)를 두 값의 배열로 옮긴 것이다. '집합족의 크기'의 부등식은 출처의 Finset.le_card_infs_mul_card_sups 이고, 출처는 이것을 Daykin inequality라 부른다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$S$는 유한집합이고 $\mathscr{P}(S)$는 [[power-set|멱집합]]이다. $S = \emptyset$이어도 된다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

1. (원소가 하나일 때의 부등식) $a_0, a_1, b_0, b_1, c_0, c_1, d_0, d_1$이 $0$ 이상인 실수이고
   $$
   \begin{aligned}
   a_0b_0 &\le c_0d_0, & a_1b_0 &\le c_0d_1, \\
   a_0b_1 &\le c_0d_1, & a_1b_1 &\le c_1d_1
   \end{aligned}
   $$
   이면 $(a_0 + a_1)(b_0 + b_1) \le (c_0 + c_1)(d_0 + d_1)$이다.
2. (네 함수 정리) $f_1, f_2, f_3, f_4 : \mathscr{P}(S) \to \mathbb{R}$의 값이 모두 $0$ 이상이고, 모든 $A$, $B \subseteq S$에서
   $$
   \begin{aligned}
   &f_1(A)\,f_2(B) \\
   &\quad \le f_3(A \cap B)\,f_4(A \cup B)
   \end{aligned}
   $$
   이면
   $$
   \begin{aligned}
   &\Bigl(\sum_{A \subseteq S} f_1(A)\Bigr)\Bigl(\sum_{A \subseteq S} f_2(A)\Bigr) \\
   &\quad \le \Bigl(\sum_{A \subseteq S} f_3(A)\Bigr)\Bigl(\sum_{A \subseteq S} f_4(A)\Bigr)
   \end{aligned}
   $$
   이다.
3. (두 값의 배열) $a < b$인 실수 $a$, $b$에 대하여 $D = \{a, b\}$라 하고, $D^S$를 $S$에서 $D$로의 [[number-of-functions|함수 전체의 집합]]이라 하자. $\omega$, $\omega' \in D^S$에 대하여, 모든 $s \in S$에서 $\omega(s) \le \omega'(s)$인 것을 $\omega \le \omega'$으로 쓰고, $s$에서의 값이 $\min\{\omega(s), \omega'(s)\}$와 $\max\{\omega(s), \omega'(s)\}$인 $D^S$의 원소를 $\omega \wedge \omega'$과 $\omega \vee \omega'$으로 쓴다. $g_1, g_2, g_3, g_4 : D^S \to \mathbb{R}$의 값이 모두 $0$ 이상이고, 모든 $\omega$, $\omega' \in D^S$에서
   $$
   \begin{aligned}
   &g_1(\omega)\,g_2(\omega') \\
   &\quad \le g_3(\omega \wedge \omega')\,g_4(\omega \vee \omega')
   \end{aligned}
   $$
   이면
   $$
   \begin{aligned}
   &\Bigl(\sum_{\omega \in D^S} g_1(\omega)\Bigr)\Bigl(\sum_{\omega \in D^S} g_2(\omega)\Bigr) \\
   &\quad \le \Bigl(\sum_{\omega \in D^S} g_3(\omega)\Bigr)\Bigl(\sum_{\omega \in D^S} g_4(\omega)\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $S$ be a finite set, possibly empty.

1. (Inequality for one element) If $a_0, a_1, b_0, b_1, c_0, c_1, d_0, d_1$ are nonnegative real numbers with $a_0b_0 \le c_0d_0$, $a_1b_0 \le c_0d_1$, $a_0b_1 \le c_0d_1$ and $a_1b_1 \le c_1d_1$, then $(a_0 + a_1)(b_0 + b_1) \le (c_0 + c_1)(d_0 + d_1)$.
2. (**Four functions theorem**) If $f_1, f_2, f_3, f_4 : \mathscr{P}(S) \to \mathbb{R}$ are nonnegative and $f_1(A)f_2(B) \le f_3(A \cap B)f_4(A \cup B)$ for all $A, B \subseteq S$, then $\bigl(\sum_{A \subseteq S} f_1(A)\bigr)\bigl(\sum_{A \subseteq S} f_2(A)\bigr) \le \bigl(\sum_{A \subseteq S} f_3(A)\bigr)\bigl(\sum_{A \subseteq S} f_4(A)\bigr)$.
3. (Two-valued configurations) Let $a < b$ be real, $D = \{a, b\}$, and let $D^S$ be the set of functions from $S$ to $D$. For $\omega, \omega' \in D^S$ write $\omega \le \omega'$ if $\omega(s) \le \omega'(s)$ for all $s \in S$, and let $\omega \wedge \omega'$ and $\omega \vee \omega'$ be the elements of $D^S$ with values $\min\{\omega(s), \omega'(s)\}$ and $\max\{\omega(s), \omega'(s)\}$ at $s$. If $g_1, g_2, g_3, g_4 : D^S \to \mathbb{R}$ are nonnegative and $g_1(\omega)g_2(\omega') \le g_3(\omega \wedge \omega')g_4(\omega \vee \omega')$ for all $\omega, \omega' \in D^S$, then $\bigl(\sum_\omega g_1(\omega)\bigr)\bigl(\sum_\omega g_2(\omega)\bigr) \le \bigl(\sum_\omega g_3(\omega)\bigr)\bigl(\sum_\omega g_4(\omega)\bigr)$.
:::

## 직관

곱 $\bigl(\sum f_1\bigr)\bigl(\sum f_2\bigr)$을 펼치면 집합의 쌍 $(A, B)$마다 항이 하나씩 나옵니다. 가정은 그 항을 쌍 $(A \cap B, A \cup B)$의 항으로 누릅니다. 그런데 서로 다른 쌍 $(A, B)$가 같은 $(A \cap B, A \cup B)$로 갈 수 있으므로, 항마다 비교해서 더하는 것만으로는 결론이 나오지 않습니다.

원소가 하나인 경우가 그 어려움을 이미 다 담고 있습니다. $a_1b_0$과 $a_0b_1$은 둘 다 $c_0d_1$로 눌리는데, 오른쪽에 $c_0d_1$은 한 번만 나오고 대신 $c_1d_0$이 있습니다. (1)은 두 항이 둘 다 크면 나머지 두 부등식 때문에 $c_1d_0$도 커야 한다는 것을 말합니다. 원소가 여러 개이면 하나씩 합쳐 가며 (1)을 되풀이해 씁니다.

(3)은 (2)를 다른 말로 적은 것입니다. 값이 $b$인 자리를 모은 집합으로 배열을 읽으면 $\wedge$는 교집합, $\vee$는 합집합이 됩니다. 열린 변과 닫힌 변, 위로 향한 스핀과 아래로 향한 스핀이 모두 이런 배열입니다.

## 증명

:::idea
(1)은 $(t - x)(t - y) \ge 0$에서 나온다. $x = a_0b_1$, $y = a_1b_0$, $t = c_0d_1$이다. (2)는 $S$의 원소 $s$를 하나 떼어 $f_i(A) + f_i(A \cup \{s\})$를 새 함수로 삼는 귀납이다.
:::

:::hint
$xy = (a_0b_0)(a_1b_1)$을 $c$와 $d$로 눌러 보라.
:::

:::hint
$s \notin A$, $s \notin B$일 때 $A$와 $A \cup \{s\}$, $B$와 $B \cup \{s\}$의 네 쌍의 교집합과 합집합을 모두 적어 보라. (1)의 네 가정이 나온다.
:::

:::proof
**(1)** $x = a_0b_1$, $y = a_1b_0$, $t = c_0d_1$로 두면 $0 \le x \le t$, $0 \le y \le t$이다. $x + y \le t + c_1d_0$을 보이면, $a_0b_0 \le c_0d_0$, $a_1b_1 \le c_1d_1$과 더해 결론을 얻는다.

$t = 0$이면 $x = y = 0$이고 $0 \le c_1d_0$이므로 성립한다. $0 < t$이면 $0 \le (t - x)(t - y) = t^2 - t(x + y) + xy$이고
$$
\begin{aligned}
xy &= (a_0b_0)(a_1b_1) \\
&\le (c_0d_0)(c_1d_1) = t\,c_1d_0
\end{aligned}
$$
이므로 $t(x + y) \le t^2 + t\,c_1d_0$이다. $t$로 나눈다.

**(2)** $|S|$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $S = \emptyset$이면 $\mathscr{P}(S) = \{\emptyset\}$이고, 결론은 $A = B = \emptyset$인 가정이다.

$|S| = n + 1$이라 하고 원소가 $n$개인 집합에서 성립한다고 하자. $s \in S$를 하나 잡고 $S' = S - \{s\}$라 하자. $A \subseteq S'$에 대하여
$$
f'_i(A) = f_i(A) + f_i(A \cup \{s\})
$$
로 둔다. $S$의 부분집합은 $s$를 원소로 갖지 않는 것과 갖는 것으로 나뉘고, 뒤의 것은 $A \cup \{s\}$($A \subseteq S'$)로 꼭 한 번씩 쓰인다. 그래서 유한집합 위의 합의 (3), (5)에 의해 $\sum_{A \subseteq S} f_i(A) = \sum_{A \subseteq S'} f'_i(A)$이다. $f'_i$가 $S'$에서 정리의 가정을 만족하는 것을 보이면 된다.

$A$, $B \subseteq S'$이고 $P = A \cap B$, $Q = A \cup B$라 하자. $s$가 $A$와 $B$에 없으므로
$$
\begin{aligned}
(A \cup \{s\}) \cap B &= P, \\
(A \cup \{s\}) \cup B &= Q \cup \{s\}, \\
A \cap (B \cup \{s\}) &= P, \\
A \cup (B \cup \{s\}) &= Q \cup \{s\}
\end{aligned}
$$
이고, $A \cup \{s\}$와 $B \cup \{s\}$의 교집합은 $P \cup \{s\}$, 합집합은 $Q \cup \{s\}$이다. 그래서
$$
\begin{aligned}
a_0 &= f_1(A), & a_1 &= f_1(A \cup \{s\}), \\
b_0 &= f_2(B), & b_1 &= f_2(B \cup \{s\}), \\
c_0 &= f_3(P), & c_1 &= f_3(P \cup \{s\}), \\
d_0 &= f_4(Q), & d_1 &= f_4(Q \cup \{s\})
\end{aligned}
$$
로 두면 $f_1$, …, $f_4$의 가정에서 (1)의 네 부등식이 나온다. (1)의 결론은 $f'_1(A)f'_2(B) \le f'_3(A \cap B)f'_4(A \cup B)$이다.

**(3)** $\omega \in D^S$에 $\operatorname{up}(\omega) = \{s \in S : \omega(s) = b\}$를 대응시키는 함수는 $D^S$에서 $\mathscr{P}(S)$로의 전단사이다. $a < b$이므로 $\operatorname{up}(\omega \wedge \omega') = \operatorname{up}(\omega) \cap \operatorname{up}(\omega')$이고 $\operatorname{up}(\omega \vee \omega') = \operatorname{up}(\omega) \cup \operatorname{up}(\omega')$이다. $f_i(\operatorname{up}(\omega)) = g_i(\omega)$로 $f_i$를 정하면 (2)의 가정이 성립하고, 유한집합 위의 합의 (3)에 의해 $\sum_\omega g_i(\omega) = \sum_{A \subseteq S} f_i(A)$이다.
:::

## 예시와 반례

:::example[집합족의 크기]
$\mathcal{A}$, $\mathcal{B} \subseteq \mathscr{P}(S)$라 하고, $A \cap B$($A \in \mathcal{A}$, $B \in \mathcal{B}$) 꼴의 집합 전체를 $\mathcal{M}$, $A \cup B$ 꼴의 집합 전체를 $\mathcal{N}$이라 합시다. $f_1$, $f_2$, $f_3$, $f_4$를 차례로 $\mathcal{A}$, $\mathcal{B}$, $\mathcal{M}$, $\mathcal{N}$의 [[indicator-function|지시함수]]로 두면 가정이 성립합니다. 왼쪽이 $1$이면 $A \in \mathcal{A}$이고 $B \in \mathcal{B}$라서 오른쪽도 $1$이기 때문입니다. 따라서
$$
|\mathcal{A}|\,|\mathcal{B}| \le |\mathcal{M}|\,|\mathcal{N}|
$$
입니다. $\mathcal{A} = \{\{1\}\}$, $\mathcal{B} = \{\{2\}\}$이면 양쪽이 $1$입니다.
:::

:::counterexample[네 부등식 가운데 하나를 뺀 경우]
(1)에서 $a_1b_0 \le c_0d_1$만 빼면 결론이 깨질 수 있습니다. $a_1 = b_0 = 1$이고 나머지 여섯 수가 $0$이면 남은 세 부등식은 $0 \le 0$으로 성립하지만, 결론의 왼쪽은 $1$이고 오른쪽은 $0$입니다.
:::

## 확인 질문

:::check[아래로 닫힌 집합족과 위로 닫힌 집합족은 얼마나 겹칠 수 있는가?]
$|S| = n$이라 하고, $\mathcal{A}$의 원소의 부분집합은 모두 $\mathcal{A}$에 들고, $\mathcal{B}$의 원소를 포함하는 $S$의 부분집합은 모두 $\mathcal{B}$에 든다고 합시다. $f_1$을 $\mathcal{A} \cap \mathcal{B}$의 지시함수, $f_2$를 값이 $1$인 상수함수, $f_3$과 $f_4$를 $\mathcal{A}$와 $\mathcal{B}$의 지시함수로 둡니다. $A \in \mathcal{A} \cap \mathcal{B}$이면 모든 $B \subseteq S$에서 $A \cap B \in \mathcal{A}$이고 $A \cup B \in \mathcal{B}$이므로 가정이 성립합니다. 그래서 $2^n|\mathcal{A} \cap \mathcal{B}| \le |\mathcal{A}|\,|\mathcal{B}|$입니다. 전체에서 차지하는 비율로 말하면, 겹치는 부분의 비율은 두 비율의 곱을 넘지 않습니다.
:::

:::check[(1)의 결론에서 등호가 성립하는 예는 무엇인가?]
여덟 수가 모두 $1$이면 가정의 네 부등식과 결론이 모두 등식입니다. 여덟 수가 모두 $0$이어도 그렇습니다.
:::
