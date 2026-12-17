---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[두 기호로 된 기호열의 괴델 수]
$\operatorname{sc}$와 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이고, $\operatorname{code}$, $\operatorname{app}$은 [[code-of-finite-sequence|유한열의 부호]]의 것이다.

1. $\operatorname{sc}(x_3)$, $\ulcorner \langle x_3 \rangle \urcorner$, $\ulcorner \langle \dot{<} \rangle \urcorner$를 구하라.
2. 괴델 수가 $2^{25} \cdot 31$인 기호열과 $2^{31} \cdot 25$인 기호열을 각각 구하라.
3. 2의 두 기호열이 $L_A$-항도 $L_A$-논리식도 아님을 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 판정으로 보여라.
:::

:::solution
1. 기호열의 괴델 수의 (1)의 (ii)에 의해 $\operatorname{sc}(x_3) = 4(2 \cdot 3 + 1) = 28$이다. 같은 (2)의 (ii)에 의해 $\ulcorner \langle \sigma \rangle \urcorner = 2\operatorname{sc}(\sigma) + 1$이므로 $\ulcorner \langle x_3 \rangle \urcorner = 57$이고, (1)의 (iii)의 $\operatorname{sc}(\dot{<}) = 288$에서 $\ulcorner \langle \dot{<} \rangle \urcorner = 577$이다.

2. 유한열의 부호의 정의와 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)에 의해 $\operatorname{app}(m, a) = \operatorname{pair}(m, a) + 1 = 2^m(2a + 1)$이다. 그래서 $\operatorname{code}(\langle 12 \rangle) = \operatorname{app}(0, 12) = 25$이고
   $$
   \begin{aligned}
   \operatorname{code}(\langle 12, 15 \rangle) &= \operatorname{app}(25, 15) \\
   &= 2^{25} \cdot 31, \\
   \operatorname{code}(\langle 15, 12 \rangle) &= \operatorname{app}(31, 12) \\
   &= 2^{31} \cdot 25
   \end{aligned}
   $$
   이다($\operatorname{code}(\langle 15 \rangle) = 31$). 기호열의 괴델 수의 (1)의 (i), (ii)에 의해 $12 = \operatorname{sc}(x_1)$, $15 = \operatorname{sc}(\doteq)$이므로, 괴델 수의 정의에 의해 $\ulcorner \langle x_1, \doteq \rangle \urcorner = 2^{25} \cdot 31$이고 $\ulcorner \langle \doteq, x_1 \rangle \urcorner = 2^{31} \cdot 25$이다. 같은 (2)의 (i)에 의해 이 괴델 수를 갖는 기호열은 이것뿐이다.

3. $n = 2^{25} \cdot 31$이라 하자. 기호열의 괴델 수의 (2)의 (iii)에 의해 $\operatorname{lh}(n) = 2$, $(n)_1 = 12$, $(n)_2 = 15$이다.
   - 항: 항과 논리식의 괴델 수는 원시 재귀로 판정된다의 (1)의 (i)은 $\operatorname{lh}(n) = 1$을 요구한다. (ii)는 $\operatorname{FnC}((n)_1)$이나 $\operatorname{PrmC}((n)_1)$을 요구하는데, $12 - 1 = 11 = \operatorname{pair}(2, 1)$이므로 $\operatorname{left}(11) = 2$이고 둘 다 거짓이다. 그래서 $\langle x_1, \doteq \rangle$은 $L_A$-항이 아니다.
   - 논리식: (3)의 (i)은 $n = 3$을, (ii)는 $\operatorname{RelC}(12)$를(이것은 $\operatorname{left}(11) = 2 \ne 5$이므로 거짓이다), (iii)은 $(n)_1 = 15$를 요구하므로 원자 논리식이 아니다. (4)의 (ii)–(iv)는 $(n)_1$이 $3, 5, 7, 9, 11, 13$ 가운데 하나이기를 요구하므로 논리식도 아니다.

   $n' = 2^{31} \cdot 25$라 하자. $\operatorname{lh}(n') = 2$, $(n')_1 = 15$, $(n')_2 = 12$이다. $15 - 1 = 14 = \operatorname{pair}(0, 7)$이므로 $\operatorname{left}(14) = 0$이고, 항의 판정 (1)의 (i), (ii)와 원자 논리식의 판정 (3)의 (ii)는 성립하지 않는다. 원자 논리식의 판정 (3)의 (iii)에서 $r = \operatorname{cut}(n', 1, 1) = \ulcorner \langle x_1 \rangle \urcorner$이고, 기호열의 괴델 수의 (7)에 의해 $\operatorname{Spl}_T(r, 2)$는 길이 $1$인 기호열 $\langle 12 \rangle$을 빈 열이 아닌 두 조각으로 나누는 것을 요구하므로 거짓이다. (3)의 (i)과 (4)의 (ii)–(iv)도 위와 같이 성립하지 않는다. 그래서 $\langle \doteq, x_1 \rangle$도 $L_A$-항도 $L_A$-논리식도 아니다.
:::

:::exercise[괴델 수의 홀짝]
$s \in (\Sigma_{\ge 0})^*$의 괴델 수 $\ulcorner s \urcorner$는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다.

1. $\ulcorner s \urcorner$가 홀수인 것은 정확히 $s$의 길이가 $1$일 때임을 보여라.
2. $s$의 길이가 $2$ 이상이면 $8 \mid \ulcorner s \urcorner$임을 보여라.
3. 괴델 수가 홀수인 $L_A$-논리식은 $\bot$ 하나뿐임을 보여라.
:::

:::solution
[[code-of-finite-sequence|유한열의 부호]]와 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)에 의해 $\operatorname{code}(t \frown \langle a \rangle) = 2^{\operatorname{code}(t)}(2a + 1)$이다. $s$의 길이가 $n \ge 1$이면 $s = t \frown \langle \sigma \rangle$($t$의 길이는 $n - 1$)이고, 괴델 수의 정의에 의해
$$
\ulcorner s \urcorner = 2^{\ulcorner t \urcorner}(2\operatorname{sc}(\sigma) + 1)
$$
이다.

1. 길이가 $0$이면 기호열의 괴델 수의 (2)의 (i)에 의해 $\ulcorner s \urcorner = 0$이고 짝수이다. 길이가 $n \ge 1$이면 위 식에서 $\ulcorner s \urcorner$가 홀수인 것은 정확히 $\ulcorner t \urcorner = 0$일 때, 곧 같은 (2)의 (i)에 의해 $t = \varepsilon$이고 $n = 1$일 때이다.

2. $n \ge 2$이면 $t$는 길이가 $1$ 이상이므로 $t = t' \frown \langle \tau \rangle$이고, $\ulcorner t \urcorner = 2^{\ulcorner t' \urcorner}(2\operatorname{sc}(\tau) + 1) \ge 2\operatorname{sc}(\tau) + 1 \ge 3$이다(기호열의 괴델 수의 (1)에 의해 $\operatorname{sc}(\tau) \ge 1$). 그래서 $2^{\ulcorner t \urcorner}$은 $2^3 = 8$의 배수이고, $8 \mid \ulcorner s \urcorner$이다.

3. 1에 의해 괴델 수가 홀수인 $L_A$-논리식은 길이가 $1$인 것이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (4)에 의해 $n = \ulcorner A \urcorner$가 논리식의 괴델 수이면 (i)–(iv) 가운데 하나이다. (ii)는 $\operatorname{cut}(n, 1, 0) = 0$이 논리식의 괴델 수이기를 요구하는데 빈 기호열은 논리식이 아니다(같은 판정에서 $\operatorname{lh}(0) = 0$이므로 (i)–(iv)가 모두 거짓이다). (iii)은 길이 $0$인 기호열을 빈 열이 아닌 두 조각으로 나누어야 하고, (iv)는 길이가 $2$ 이상이어야 하므로 성립하지 않는다. 남은 (i)에서 $\operatorname{lh}(n) = 1$이므로 $r = \operatorname{cut}(n, 1, 0) = 0$은 빈 기호열의 부호이다. (3)의 (ii)는 $\operatorname{RelC}(c)$에서 $\operatorname{arC}(c) = \operatorname{left}(\operatorname{right}(c \mathbin{\dot{-}} 1) \mathbin{\dot{-}} 1) \ge 1$이므로 기호열의 괴델 수의 (7)에 의해 빈 기호열을 빈 열이 아닌 $\operatorname{arC}(c)$개의 조각으로 나누어야 하고, (3)의 (iii)도 빈 기호열을 두 조각으로 나누어야 하므로 둘 다 거짓이다. 그래서 (3)의 (i), 곧 $n = 3 = \ulcorner \langle \bot \rangle \urcorner$뿐이다. 거꾸로 $\bot$은 $L_A$-논리식이고 $\ulcorner \langle \bot \rangle \urcorner = 3$은 홀수이다.
:::

:::exercise[공리 하나를 더한 집합의 정리 전체]
$\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $A$가 $L_A$-문장이라 하자. 결정가능한 문장 집합, $\operatorname{Thm}$은 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다. $\Gamma' = \Gamma \cup \{A\}$로 둔다.

1. $\Gamma'$이 결정가능함을 보여라.
2. $b \in \Theta_{\Gamma'}$인 것은 정확히 $b \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고
   $$
   \operatorname{conc}(\operatorname{conc}(19, \ulcorner A \urcorner), b) \in \Theta_\Gamma
   $$
   일 때임을 보여라.
3. $\Theta_\Gamma$가 결정가능 집합이면 $\Theta_{\Gamma'}$도 결정가능 집합임을 보여라.
:::

:::solution
1. 결정가능한 공리 집합과 정리 전체의 (4)에 의해 $\ulcorner \Gamma \urcorner$은 재귀 관계이고, $\{A\}$는 유한집합이므로 $\ulcorner \{A\} \urcorner$은 원시 재귀 관계이다. $\ulcorner \Gamma' \urcorner = \ulcorner \Gamma \urcorner \cup \ulcorner \{A\} \urcorner$이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2)에 의해 $\ulcorner \Gamma' \urcorner$은 재귀 관계이고, 같은 (4)에 의해 $\Gamma'$은 결정가능하다.

2. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (8)(연역 정리)에 의해 $L_A$-문장 $B$에서 $\Gamma \cup \{A\} \vdash_{L_A} B$인 것은 정확히 $\Gamma \vdash_{L_A} (A \to B)$일 때이다. $(A \to B)$는 $L_A$-문장이고, [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해
   $$
   \begin{aligned}
   &\ulcorner (A \to B) \urcorner \\
   &= \operatorname{conc}(\operatorname{conc}(19, \ulcorner A \urcorner), \ulcorner B \urcorner)
   \end{aligned}
   $$
   이다. $\Theta_{\Gamma'}$의 원소는 $L_A$-문장의 괴델 수이므로, $b \in \Theta_{\Gamma'}$인 것은 정확히 $b = \ulcorner B \urcorner$인 $L_A$-문장 $B$가 있고 $\Gamma' \vdash_{L_A} B$일 때, 곧 $b \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 위 수가 $\Theta_\Gamma$에 들 때이다. 거꾸로 위 수가 $\Theta_\Gamma$에 들면, [[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)의 (i)에 의해 괴델 수가 같은 문장은 $(A \to B)$ 하나뿐이므로 $\Gamma \vdash_{L_A} (A \to B)$이다.

3. $h(b) = \operatorname{conc}(\operatorname{conc}(19, \ulcorner A \urcorner), b)$는 [[code-of-finite-sequence|유한열의 부호]]의 (4)와 [[primitive-recursive-function|원시 재귀 함수]]의 합성으로 원시 재귀 함수이다. $\chi_{\Theta_\Gamma}$가 재귀 함수이면, 재귀 관계와 결정가능 집합의 (3)에 의해 $h(b) \in \Theta_\Gamma$인 $\langle b \rangle$ 전체가 재귀 관계이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$은 원시 재귀이므로, 재귀 관계와 결정가능 집합의 (1), (2)와 2에 의해 $\Theta_{\Gamma'}$은 결정가능 집합이다.
:::

:::exercise[계산 가능 열거인 공리 집합의 정리 전체]
$\Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\{\ulcorner B \urcorner : B \in \Gamma\}$가 계산 가능 열거 집합이라 하자(결정가능하다고는 가정하지 않는다). $\Theta_\Gamma$가 계산 가능 열거 집합임을 보여라. $\operatorname{Prf}_\Gamma$, $\operatorname{Drv}_{L_A}$는 [[derivations-are-primitive-recursive|도출의 부호는 원시 재귀로 판정된다]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다.
:::

:::solution
[[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $\{\ulcorner B \urcorner : B \in \Gamma\} = \{c : \exists y\, S(c, y)\}$인 $2$자리 재귀 관계 $S$가 있다. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고 $\operatorname{lh}$, $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. 수 $a$, $w$에 대하여 $d = \operatorname{left}(w)$, $z = \operatorname{right}(w)$, $j = (d)_{\operatorname{lh}(d)}$, $l = \operatorname{left}(j)$로 두고, 다음이 모두 성립하는 $\langle a, w \rangle$ 전체인 $2$자리 관계를 $V$라 하자.
- $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $\operatorname{Drv}_{L_A}(d)$이며 $\operatorname{right}(j) = a$이다.
- $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $S((l)_i, (z)_i)$이다.

**$V$는 재귀 관계이다.** 첫째 줄은 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8), 도출의 부호는 원시 재귀로 판정된다의 (7)(곧 (4)), [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)에 의해 원시 재귀이다. 둘째 줄은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $S((l)_i, (z)_i)$인 $\langle w, i \rangle$ 전체가 재귀 관계이고, 같은 (6)의 마지막 문장을 한계 $\operatorname{lh}(l) + 1$로 써서 "$i < \operatorname{lh}(l) + 1$인 모든 $i$에서 $i = 0$이거나 $S((l)_i, (z)_i)$"가 재귀이다. 재귀 관계와 결정가능 집합의 (1), (2)에 의해 $V$는 재귀 관계이다.

**$\Theta_\Gamma = \{a : \exists w\, V(a, w)\}$이다.** 도출의 부호는 원시 재귀로 판정된다의 (6)의 (iii)에 의해, $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$일 때 $\operatorname{Prf}_\Gamma(d, a)$인 것은 정확히 $\operatorname{Drv}_{L_A}(d)$, $\operatorname{right}(j) = a$이고 $1 \le i \le \operatorname{lh}(l)$인 모든 $i$에서 $(l)_i \in \ulcorner \Gamma \urcorner$일 때이다.
- $V(a, w)$이면 모든 $i$에서 $S((l)_i, (z)_i)$이므로 $(l)_i \in \ulcorner \Gamma \urcorner$이고, $\operatorname{Prf}_\Gamma(d, a)$이다. 같은 (7)에 의해 $a$는 $\Gamma \vdash_{L_A} A$인 $L_A$-문장 $A$의 괴델 수이므로 $a \in \Theta_\Gamma$이다.
- 거꾸로 $a = \ulcorner A \urcorner \in \Theta_\Gamma$이면 같은 (7)에 의해 $\operatorname{Prf}_\Gamma(d, a)$인 $d$가 있다. $j$, $l$을 위와 같이 두고 $r = \operatorname{lh}(l)$이라 하자. $1 \le i \le r$인 $i$마다 $(l)_i \in \ulcorner \Gamma \urcorner$이므로 $S((l)_i, y)$인 $y$가 있고, 그런 가장 작은 $y$를 $y_i$라 하자. $z = \operatorname{code}(\langle y_1, \dots, y_r \rangle)$($r = 0$이면 $z = 0$), $w = \operatorname{pair}(d, z)$로 두면 유한열의 부호의 (3)의 (iii)과 짝짓기의 (2)에 의해 $(z)_i = y_i$이고 $\operatorname{left}(w) = d$, $\operatorname{right}(w) = z$이므로 $V(a, w)$이다.

그래서 $\Theta_\Gamma$는 계산 가능 열거 집합이다. 증인 $w$는 도출의 부호와, 도출이 쓴 전제마다 그것이 $\Gamma$에 든다는 증인을 함께 담는다. 전제는 유한 개이므로 가장 작은 증인을 차례로 잡을 수 있다.
:::

:::exercise[공리 집합이 결정가능하지 않으면]
$X \subseteq \mathbb{Z}_{\ge 0}$마다 $L_A$-문장의 집합
$$
\Gamma_X = \{\underline{n} \mathrel{\dot{<}} \dot{0} : n \in X\}
$$
를 둔다. 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이고, $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다.

1. 모든 수 $m$에서 $\Gamma_X \vdash_{L_A} \underline{m} \mathrel{\dot{<}} \dot{0}$인 것은 정확히 $m \in X$일 때임을 보여라.
2. $\mathrm{K}$를 [[halting-problem|정지 문제]]의 정지 집합이라 할 때, $X = \mathbb{Z}_{\ge 0} - \mathrm{K}$이면 $\Theta_{\Gamma_X}$가 계산 가능 열거 집합이 아님을 보여라. [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에서 $\Gamma$가 결정가능하다는 가정은 빼면 안 된다.
:::

:::solution
1. $m \in X$이면 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)에 의해 $\Gamma_X \vdash_{L_A} \underline{m} \mathrel{\dot{<}} \dot{0}$이다.

   거꾸로 $m \notin X$라 하자. [[structure-for-a-language|L-구조]]의 (4)의 $\mathfrak{N}$에서 $\dot{<}$의 해석만 $\{\langle n, 0 \rangle : n \in X\}$로 바꾼 $L_A$-구조를 $\mathfrak{M}_X$라 하자. $\dot{0}$, $\dot{s}$의 해석이 $\mathfrak{N}$과 같으므로, 산술의 비표준 모형의 (1)에 의해 모든 $n$에서 $\underline{n}^{\mathfrak{M}_X} = n$이고 $\dot{0}^{\mathfrak{M}_X} = 0$이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1), (3)에 의해 $\mathfrak{M}_X \models \underline{n} \mathrel{\dot{<}} \dot{0}$인 것은 정확히 $\langle n, 0 \rangle \in \dot{<}^{\mathfrak{M}_X}$, 곧 $n \in X$일 때이다. 그래서 $\mathfrak{M}_X$는 $\Gamma_X$의 모형이고 $\mathfrak{M}_X \not\models \underline{m} \mathrel{\dot{<}} \dot{0}$이다. [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\Gamma_X \nvdash_{L_A} \underline{m} \mathrel{\dot{<}} \dot{0}$이다.

2. [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)과 같은 꼴로 원자 논리식 $\dot{<} t_1 t_2$의 괴델 수는 $\operatorname{conc}(\operatorname{conc}(577, \ulcorner t_1 \urcorner), \ulcorner t_2 \urcorner)$이다([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)의 (ii)와 $\ulcorner \langle \dot{<} \rangle \urcorner = 2 \cdot 288 + 1 = 577$). 그래서 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (2)에 의해
   $$
   \begin{aligned}
   &g(m) \\
   &= \operatorname{conc}(\operatorname{conc}(577, \operatorname{num}(m)), 97)
   \end{aligned}
   $$
   은 $\ulcorner \underline{m} \mathrel{\dot{<}} \dot{0} \urcorner$이고, [[code-of-finite-sequence|유한열의 부호]]의 (4)와 합성에 의해 $g$는 원시 재귀 함수이다. 1에 의해 $m \in X$인 것은 정확히 $g(m) \in \Theta_{\Gamma_X}$일 때이다.

   $\Theta_{\Gamma_X} = \{a : \exists y\, R(a, y)\}$인 $2$자리 재귀 관계 $R$이 있다고 하자. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $R(g(m), y)$인 $\langle m, y \rangle$ 전체는 재귀 관계이고, $X = \{m : \exists y\, R(g(m), y)\}$는 계산 가능 열거 집합이 된다. $X = \mathbb{Z}_{\ge 0} - \mathrm{K}$이면 이것은 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋난다. 그래서 $\Theta_{\Gamma_X}$는 계산 가능 열거 집합이 아니다. 이 $\Gamma_X$는 괴델 수의 집합이 계산 가능 열거 집합도 아니어서, 결정가능한 공리 집합과 정리 전체의 (5)의 결론이 성립하지 않는다.
:::
