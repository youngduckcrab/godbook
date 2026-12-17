---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[두 관계의 대각 집합]
$R_e$, $S_R$는 [[no-universal-recursive-relation|보편 재귀 관계는 없다]]의 것이고, $\operatorname{quo}$, $\operatorname{rem}$은 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)의 것이다.

1. $\operatorname{rem}(2, \operatorname{quo}(2^y, x)) = 1$인 $\langle x, y \rangle$ 전체인 $2$자리 관계를 $R$이라 하자. 곧 $R(x, y)$는 $x$를 이진법으로 적었을 때 $2^y$의 자리가 $1$이라는 것이다. $R$이 재귀 관계임을 보이고, $R_5$와 $S_R$를 구하라. 모든 $R_e$가 유한집합임을 보이고, $S_R$가 어떤 $R_e$와도 다르다는 것을 직접 확인하라.
2. $x \mid y$인 $\langle x, y \rangle$ 전체인 $2$자리 관계를 $R'$이라 하자. $R'_0$, $R'_3$과 $S_{R'}$을 구하고, $S_{R'}$이 어떤 $R'_e$와도 다르다는 것을 직접 확인하라.
:::

:::solution
1. 나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다의 (2)와 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (3)에 의해 $\langle x, y \rangle$에서 값이 $\operatorname{rem}(2, \operatorname{quo}(2^y, x))$인 함수는 원시 재귀 함수의 합성으로 원시 재귀이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 그 값이 $1$인 $\langle x, y \rangle$ 전체 $R$은 원시 재귀 관계이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다.

   $2^y \ge 1$이므로 $\operatorname{quo}(2^y, x)$는 $x$를 $2^y$로 나눈 몫이다.
   - $5$를 $1, 2, 4$로 나눈 몫은 $5, 2, 1$이고, 이것을 $2$로 나눈 나머지는 $1, 0, 1$이다. $y \ge 3$이면 $2^y \ge 8 > 5$이므로 몫은 $0$이고 나머지도 $0$이다. 그래서 $R_5 = \{0, 2\}$이다.
   - $2^y > e$이면 몫이 $0$이므로 $R(e, y)$가 아니다. $R_e \subseteq \{y : 2^y \le e\} \subseteq \{0, 1, \dots, e\}$이므로 $R_e$는 유한집합이다.
   - $y$에 대한 귀납으로 $y < 2^y$이다($0 < 1$이고, $y < 2^y$이면 $y + 1 \le 2^y < 2^{y+1}$). 그래서 $\operatorname{quo}(2^y, y) = 0$이고 $R(y, y)$가 아니다. $S_R = \mathbb{Z}_{\ge 0}$이다.

   $S_R$는 무한집합이고 모든 $R_e$는 유한집합이므로 $S_R \ne R_e$이다. 보편 재귀 관계는 없다의 (1)대로 $e \in S_R$이고 $e \notin R_e$이다.

2. 나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다의 (1)에 의해 $R'$은 원시 재귀 관계이다. 같은 (1)의 마지막 문장에 의해 $0 \mid y$인 것은 정확히 $y = 0$일 때이므로 $R'_0 = \{0\}$이고, $R'_3 = \{0, 3, 6, 9, \dots\}$은 $3$의 배수 전체이다. 모든 $y$에서 $y \cdot 1 = y$이므로 $y \mid y$이고, $S_{R'} = \emptyset$이다. 한편 같은 (1)에 의해 모든 $e$에서 $e \mid 0$이므로 $0 \in R'_e$이고, $R'_e \ne \emptyset = S_{R'}$이다.
:::

:::exercise[정리가 아닌 문장의 괴델 수]
$\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma$이며 무모순이라 하자. $\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다.

1. $\mathbb{Z}_{\ge 0} - \Theta_\Gamma$는 계산 가능 열거 집합이 아님을 보여라.
2. $L_A$-문장 $A$ 가운데 $\Gamma \vdash_{L_A} A$가 아닌 것의 괴델 수 전체 $N_\Gamma$도 계산 가능 열거 집합이 아님을 보여라.
:::

:::solution
1. [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (5)에 의해 $\Theta_\Gamma$는 계산 가능 열거 집합이다. $\mathbb{Z}_{\ge 0} - \Theta_\Gamma$도 계산 가능 열거 집합이면 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $\Theta_\Gamma$는 결정가능 집합이다. 이것은 [[consistent-extensions-of-q-are-undecidable|𝖰 를 품는 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)와 어긋난다.

2. $\Theta_\Gamma$의 원소는 $L_A$-문장의 괴델 수이므로
   $$
   \begin{aligned}
   \mathbb{Z}_{\ge 0} - \Theta_\Gamma = {}&(\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner) \\
   &\cup N_\Gamma
   \end{aligned}
   $$
   이다. [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (7)에 의해 $\ulcorner \mathrm{Sent}_{L_A} \urcorner$과 그 여집합은 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이다. $N_\Gamma$가 계산 가능 열거 집합이면 같은 (2)에 의해 $\mathbb{Z}_{\ge 0} - \Theta_\Gamma$도 그렇게 되어 1과 어긋난다.
:::

:::exercise[𝖰 와 함께 무모순인 문장]
$\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$는 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다. $L_A$-문장 $A$ 가운데 $\mathsf{Q} \cup \{A\}$가 무모순인 것의 괴델 수 전체를 $\mathrm{Cs}$라 하자.

1. $\Theta^{\neg}_{\mathsf{Q}}$가 계산 가능 열거 집합임을 보여라.
2. $\mathrm{Cs} = \ulcorner \mathrm{Sent}_{L_A} \urcorner - \Theta^{\neg}_{\mathsf{Q}}$임을 보여라.
3. $\mathrm{Cs}$는 결정가능 집합이 아니고, 계산 가능 열거 집합도 아님을 보여라.
:::

:::solution
1. [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (1)에 의해 $\Theta_{\mathsf{Q}} = \{b : \exists d\, V(b, d)\}$인 원시 재귀 관계 $V$가 있다. [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $L_A$-문장 $A$에서 $\ulcorner \neg A \urcorner = \operatorname{conc}(7, \ulcorner A \urcorner)$이므로
   $$
   \begin{aligned}
   \Theta^{\neg}_{\mathsf{Q}} = \{a : {}&\exists d\, (a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner \\
   &\land V(\operatorname{conc}(7, a), d))\}
   \end{aligned}
   $$
   이다. $a$에서의 값이 $\operatorname{conc}(7, a)$인 함수는 같은 (1)에 의해 원시 재귀이고, [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)과 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)에 의해 괄호 안의 $2$자리 관계는 원시 재귀이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)과 [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $\Theta^{\neg}_{\mathsf{Q}}$는 계산 가능 열거 집합이다.

2. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iv)에 의해 $L_A$-문장 $A$에서 $\mathsf{Q} \cup \{A\}$가 모순인 것은 정확히 $\mathsf{Q} \vdash_{L_A} \neg A$일 때, 곧 $\ulcorner A \urcorner \in \Theta^{\neg}_{\mathsf{Q}}$일 때이다.

3. 같은 (11)의 (iii)에 의해 $\mathsf{Q} \vdash_{L_A} A$인 것은 정확히 $\mathsf{Q} \cup \{\neg A\}$가 모순일 때, 곧 $\operatorname{conc}(7, \ulcorner A \urcorner) \notin \mathrm{Cs}$일 때이다. 그래서
   $$
   \begin{aligned}
   \Theta_{\mathsf{Q}} = \{&a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner : \\
   &\operatorname{conc}(7, a) \notin \mathrm{Cs}\}
   \end{aligned}
   $$
   이다. $\mathrm{Cs}$가 결정가능 집합이면 재귀 관계와 결정가능 집합의 (1), (2), (3)에 의해 $\Theta_{\mathsf{Q}}$도 결정가능 집합이 되어 𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다의 (2)와 어긋난다.

   2에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{Cs} = (\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner) \cup \Theta^{\neg}_{\mathsf{Q}}$이다. 앞의 것은 결정가능 집합이므로 계산 가능 열거 집합의 (1)에 의해, 뒤의 것은 1에 의해 계산 가능 열거 집합이고, 같은 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{Cs}$는 계산 가능 열거 집합이다. $\mathrm{Cs}$도 계산 가능 열거 집합이면 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 결정가능 집합이 되어 앞 문단과 어긋난다.
:::

:::exercise[𝖰 가 가르지 못하는 문장 전체]
$L_A$-문장 $A$ 가운데 $\mathsf{Q} \vdash_{L_A} A$도 $\mathsf{Q} \vdash_{L_A} \neg A$도 아닌 것의 괴델 수 전체를 $I$라 하자. $\Theta_{\mathsf{Q}}$와 $\Theta^{\neg}_{\mathsf{Q}}$는 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다.

1. $I \ne \emptyset$임을 보여라.
2. $I$는 계산 가능 열거 집합이 아님을 보여라.
:::

:::solution
1. [[q-is-undecidable|𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다]]의 (4)에 의해 $I$의 원소가 있다.

2. $\Theta^{\neg}_{\mathsf{Q}}$는 계산 가능 열거 집합이다. 𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다의 (1)에 의해 $\Theta_{\mathsf{Q}} = \{b : \exists d\, V(b, d)\}$인 원시 재귀 관계 $V$가 있고, [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 $\ulcorner \neg A \urcorner = \operatorname{conc}(7, \ulcorner A \urcorner)$이므로, $\Theta^{\neg}_{\mathsf{Q}}$는 $a \in \ulcorner \mathrm{Sent}_{L_A} \urcorner$이고 $V(\operatorname{conc}(7, a), d)$인 $\langle a, d \rangle$ 전체에서 증인을 갖는 $a$ 전체이다. 이 관계는 [[codes-of-terms-and-formulas-are-primitive-recursive|항과 논리식의 괴델 수는 원시 재귀로 판정된다]]의 (8)과 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)에 의해 원시 재귀이고 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다.

   $L_A$-문장의 괴델 수 $a$는 $\Theta_{\mathsf{Q}}$, $\Theta^{\neg}_{\mathsf{Q}}$, $I$ 가운데 적어도 하나에 들고, 𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다의 (1)에 의해 $\Theta_{\mathsf{Q}} \cap \Theta^{\neg}_{\mathsf{Q}} = \emptyset$이다. 그래서
   $$
   \begin{aligned}
   \mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}} = {}&(\mathbb{Z}_{\ge 0} - \ulcorner \mathrm{Sent}_{L_A} \urcorner) \\
   &\cup \Theta^{\neg}_{\mathsf{Q}} \cup I
   \end{aligned}
   $$
   이다. $I$가 계산 가능 열거 집합이면, 첫째 집합은 결정가능 집합이므로 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1), (2)에 의해 $\mathbb{Z}_{\ge 0} - \Theta_{\mathsf{Q}}$가 계산 가능 열거 집합이 되어 𝖰 의 정리 전체는 계산 가능 열거이지만 결정가능하지 않다의 (3)과 어긋난다.
:::

:::exercise[원소가 하나뿐인 모형만 갖는 공리 집합]
$L_A$-문장의 집합
$$
\Gamma = \{\forall x_1 \forall x_2\, x_1 \doteq x_2,\ \forall x_1\, \neg\, x_1 \mathrel{\dot{<}} x_1\}
$$
을 생각한다. $\Theta_\Gamma$와 "모든 문장을 가른다"는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]와 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다.

1. 정의역이 $\{0\}$이고 $\dot{<}$의 해석이 $\emptyset$인 $L_A$-구조 $\mathfrak{O}$가 $\Gamma$의 모형이고, $\Gamma$의 모형은 모두 $\mathfrak{O}$와 동형임을 보여라. 동형은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다.
2. $\Gamma$가 모든 문장을 가르고 $\Theta_\Gamma$가 결정가능 집합임을 보여라.
3. $\Gamma \cup \mathsf{Q}$가 모순인 집합임을 보여라. [[theories-consistent-with-q-are-undecidable|𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다]]의 (2)에서 $\Gamma \cup \mathsf{Q}$가 무모순이라는 가정은 빼면 안 된다.
:::

:::solution
1. 정의역이 $\{0\}$이면 $\dot{0}$, $\dot{s}$, $\dot{+}$, $\dot{\times}$의 해석은 값이 늘 $0$인 함수로 정해지고, $\mathfrak{O}$는 $L_A$-구조이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4), (5)에 의해, $\mathfrak{M} \models \forall x_1 \forall x_2\, x_1 \doteq x_2$인 것은 정확히 정의역의 모든 두 원소가 같을 때, 곧 정의역의 원소가 하나뿐일 때이고, $\mathfrak{M} \models \forall x_1\, \neg\, x_1 \mathrel{\dot{<}} x_1$인 것은 정확히 모든 원소 $c$에서 $\langle c, c \rangle \notin \dot{<}^{\mathfrak{M}}$일 때이다. 그래서 $\mathfrak{O} \models \Gamma$이다.

   $\mathfrak{M} \models \Gamma$이면 정의역은 한 원소 $c$로 된 $\{c\}$이고, 함수 기호의 해석은 값이 늘 $c$인 함수이며, $\dot{<}^{\mathfrak{M}}$은 $\langle c, c \rangle$를 품지 않으므로 $\emptyset$이다. 전단사 $h : \{0\} \to \{c\}$는 모든 함수 기호와 관계 기호의 해석을 옮기므로 $\mathfrak{O}$에서 $\mathfrak{M}$으로의 동형사상이다.

2. $A$가 $L_A$-문장이라 하자. $\mathfrak{O} \models A$이면 $\Gamma \vdash_{L_A} A$임을 보인다. $\Gamma \nvdash_{L_A} A$라 하면 [[completeness-theorem|완전성 정리]]의 (4)에 의해 $\mathfrak{M} \models \Gamma$, $\mathfrak{M} \not\models A$인 $L_A$-구조 $\mathfrak{M}$이 있다. 1에 의해 $\mathfrak{M}$은 $\mathfrak{O}$와 동형이고, 구조의 동형과 같은 문장을 만족함의 (4)에 의해 $\mathfrak{O} \not\models A$이다. 같은 논법을 $\neg A$에 쓰면, $\mathfrak{O} \models \neg A$이면 $\Gamma \vdash_{L_A} \neg A$이다. 만족은 자유변수의 값으로 정해진다의 (4)의 (ii)에 의해 $\mathfrak{O} \models A$와 $\mathfrak{O} \models \neg A$ 가운데 하나는 성립하므로, $\Gamma \vdash_{L_A} A$이거나 $\Gamma \vdash_{L_A} \neg A$이다. 곧 $\Gamma$는 모든 문장을 가른다. $\Gamma$는 유한집합이므로 결정가능한 공리 집합과 정리 전체의 (4)에 의해 결정가능하고, 모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다의 (1)에 의해 $\Theta_\Gamma$는 결정가능 집합이다.

3. $\mathsf{Q}_2 = \forall x_1\, \neg\, \dot{0} \doteq \dot{s}\, x_1$은 [[robinson-arithmetic|로빈슨 산술]]의 공리이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)와 (7)의 (vi)을 두 번 쓰면 $\Gamma \vdash_{L_A} \dot{0} \doteq \dot{s}\, \dot{0}$이고, (2)와 (7)의 (vi)에 의해 $\mathsf{Q} \vdash_{L_A} \neg\, \dot{0} \doteq \dot{s}\, \dot{0}$이다. 같은 (3)과 (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \mathsf{Q} \vdash_{L_A} \bot$이다. 1과 [[satisfiable-implies-consistent|만족가능하면 무모순 (1차 논리)]]의 (4)에 의해 $\Gamma$는 무모순이고, 2에 의해 $\Theta_\Gamma$는 결정가능 집합이다. 그래서 $\Gamma$가 무모순이어도 $\Gamma \cup \mathsf{Q}$가 모순이면 𝖰 와 함께 무모순인 집합의 정리 전체는 결정가능하지 않다의 (2)의 결론이 성립하지 않는다.
:::
