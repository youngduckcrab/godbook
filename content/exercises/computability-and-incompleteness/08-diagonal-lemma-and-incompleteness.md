---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "The First Incompleteness Theorem 절, 연습문제, content/incompleteness/incompleteness-provability/first-incompleteness-thm.tex:107–112 — 문제 '괴델 문장이 거짓인 모형'의 1과 같은 발상(출처는 𝖰 ∪ {¬G_𝖰} 가 무모순이지만 ω-무모순이 아님을 보이라고 하고, 이 문제는 Γ ∪ {¬G_Γ} 가 무모순임을 보인 뒤 그 모형이 𝔑 과 동형이 아님을 보인다)"
added: 2026-12-17
---

:::exercise[소수를 정의하는 논리식]
$L_A$-논리식
$$
\begin{aligned}
\mathrm{Pr} = \bigl(&\underline{1} \mathrel{\dot{<}} x_1 \land (\forall x_2 \mathrel{\dot{<}} x_1)\, (\forall x_3 \mathrel{\dot{<}} x_1) \\
&\neg\, (x_2 \mathbin{\dot{\times}} x_3) \doteq x_1\bigr)
\end{aligned}
$$
를 생각한다. $\mathfrak{N}$에서 정의한다는 것은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이고, 유계 양화와 Δ₀·Σ₁ 문장은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다.

1. $\mathrm{Pr}$이 소수 전체의 집합을 $\mathfrak{N}$에서 정의함을 보여라.
2. 다음 두 문장이 각각 Σ₁ 문장, Δ₀ 문장임을 확인하고, $\mathsf{Q} \vdash_{L_A} S_1$, $\mathsf{Q} \vdash_{L_A} \neg S_2$임을 보여라.
   $$
   \begin{aligned}
   S_1 &= \exists x_1\, \bigl((\underline{90} \mathrel{\dot{<}} x_1 \land x_1 \mathrel{\dot{<}} \underline{100}) \\
   &\qquad \land \mathrm{Pr}\bigr), \\
   S_2 &= (\exists x_1 \mathrel{\dot{<}} \underline{96})\, (\underline{90} \mathrel{\dot{<}} x_1 \land \mathrm{Pr})
   \end{aligned}
   $$
:::

:::solution
1. 유계 양화의 조건 $x_2, x_3 \notin \operatorname{FV}(x_1)$이 성립하고, 유계 양화사와 Δ₀·Σ₁ 논리식의 (6)에 의해 $\mathrm{Pr}$은 Δ₀ 논리식이며 같은 (5)의 (i)에 의해 $\operatorname{FV}(\mathrm{Pr}) = \{x_1\}$이다. 같은 (5)의 (ii), (iii)에 의해 $\mathfrak{N} \models \mathrm{Pr}(\underline{n}/x_1)$인 것은 정확히 $1 < n$이고 $a, b < n$인 어떤 $a$, $b$에서도 $ab \ne n$일 때이다.
   - $n$이 소수이면 $n \ge 2$이다. $a, b < n$이고 $ab = n$이라 하면 $a, b \ne 0$이고, $a = 1$이면 $b = n$이 되어 $b < n$과 어긋나므로 $a \ge 2$이다. 그러면 $a$는 $n$의 약수이고 $1 < a < n$이므로 $n$이 소수라는 것과 어긋난다. 그래서 $\mathfrak{N} \models \mathrm{Pr}(\underline{n}/x_1)$이다.
   - $n$이 소수가 아니고 $n \ge 2$이면 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (3)에 의해 $n$의 약수 $a$로서 $a \ne 1$, $a \ne n$인 것이 있다. $n = ab$로 두면 $a \ge 2$, $b \ge 2$이므로 $a, b < n$이고, $\mathrm{Pr}(\underline{n}/x_1)$은 거짓이다. $n \le 1$이면 $1 < n$이 거짓이다.

   정의의 뜻대로 $\mathrm{Pr}$은 소수 전체를 $\mathfrak{N}$에서 정의한다.

2. $S_1$은 Δ₀ 논리식 $((\underline{90} \mathrel{\dot{<}} x_1 \land x_1 \mathrel{\dot{<}} \underline{100}) \land \mathrm{Pr})$ 앞에 $\exists x_1$을 붙였으므로 Σ₁ 문장이다. $S_2$는 Δ₀ 논리식에 유계 양화를 붙였고 자유변수가 없으므로 Δ₀ 문장이다.
   - $97$은 소수이고 $90 < 97 < 100$이므로, 1과 유계 양화사와 Δ₀·Σ₁ 논리식의 (9)에 의해 $\mathfrak{N} \models S_1$이다. [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (3)에 의해 $\mathsf{Q} \vdash_{L_A} S_1$이다.
   - 유계 양화사와 Δ₀·Σ₁ 논리식의 (5)의 (iii)에 의해 $\mathfrak{N} \models S_2$인 것은 $90 < k < 96$인 소수 $k$가 있을 때이다. $91 = 7 \cdot 13$, $92 = 2 \cdot 46$, $93 = 3 \cdot 31$, $94 = 2 \cdot 47$, $95 = 5 \cdot 19$이므로 그런 $k$는 없고 $\mathfrak{N} \not\models S_2$이다. 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} \neg S_2$이다.
:::

:::exercise[자기 괴델 수의 홀짝을 말하는 문장]
$\operatorname{dg}$를 $\mathsf{Q}$에서 표현하는 $L_A$-논리식 $D$ 하나를 잡고, [[diagonal-lemma|대각화 보조정리]]를 $D$와 다음 두 논리식에 써서 얻는 문장을 각각 $A$, $A'$이라 하자.
$$
\begin{aligned}
B &= \exists x_2\, x_1 \doteq (x_2 \mathbin{\dot{+}} x_2), \\
B' &= (\exists x_2 \mathrel{\dot{<}} x_1)\, x_1 \doteq \dot{s}(x_2 \mathbin{\dot{+}} x_2)
\end{aligned}
$$
$\mathsf{Q} \vdash_{L_A} A$이고 $\mathsf{Q} \vdash_{L_A} \neg A'$임을 보여라. 괴델 수는 [[godel-numbering-of-strings|기호열의 괴델 수]]의 것이다.
:::

:::solution
**길이가 $2$ 이상인 기호열의 괴델 수는 짝수이다.** $s$의 길이가 $2$ 이상이면 $s = t \frown \langle \sigma \rangle$이고 $t \ne \varepsilon$이다. 기호열의 괴델 수의 (2)의 (ii)와 [[code-of-finite-sequence|유한열의 부호]]의 $\operatorname{app}$의 정의, [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)에 의해 $\ulcorner s \urcorner = \operatorname{app}(\ulcorner t \urcorner, \operatorname{sc}(\sigma)) = 2^{\ulcorner t \urcorner}(2\operatorname{sc}(\sigma) + 1)$이고, 기호열의 괴델 수의 (2)의 (i)에 의해 $\ulcorner t \urcorner \ge 1$이므로 $\ulcorner s \urcorner$는 짝수이다.

대각화 보조정리의 (2)에 의해 $A$와 $A'$은 $\exists x_2$로 시작하는 문장이므로 길이가 $2$ 이상이고, $a = \ulcorner A \urcorner$, $a' = \ulcorner A' \urcorner$는 짝수이다.

- $B$는 원자 논리식 앞에 $\exists x_2$를 붙인 Σ₁ 논리식이고 $\operatorname{FV}(B) = \{x_1\}$이다. $B(\underline{a}/x_1) = \exists x_2\, \underline{a} \doteq (x_2 \mathbin{\dot{+}} x_2)$는 Σ₁ 문장이고, $a = 2 \cdot \frac{a}{2}$이므로 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (9)에 의해 $\mathfrak{N}$에서 참이다. [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (3)에 의해 $\mathsf{Q} \vdash_{L_A} B(\underline{a}/x_1)$이고, 대각화 보조정리의 (3)에 의해 $\mathsf{Q} \vdash_{L_A} A$이다.
- $x_2 \notin \operatorname{FV}(x_1)$이므로 $B'$은 Δ₀ 논리식이고 $\operatorname{FV}(B') = \{x_1\}$이다. 유계 양화사와 Δ₀·Σ₁ 논리식의 (5)의 (ii)에 의해
  $$
  \begin{aligned}
  &B'(\underline{a'}/x_1) \\
  &= (\exists x_2 \mathrel{\dot{<}} \underline{a'})\, \underline{a'} \doteq \dot{s}(x_2 \mathbin{\dot{+}} x_2)
  \end{aligned}
  $$
  은 Δ₀ 문장이고, 같은 (5)의 (iii)에 의해 이것이 $\mathfrak{N}$에서 참인 것은 $a' = 2k + 1$인 $k < a'$이 있을 때이다. $a'$은 짝수이므로 거짓이고, 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} \neg B'(\underline{a'}/x_1)$이다. 대각화 보조정리의 (3)에 의해 $\mathsf{Q} \vdash_{L_A} \neg A'$이다.
:::

:::exercise[ω-무모순인 집합이 도출하는 Σ₁ 문장]
$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\Gamma$가 [[omega-consistency|ω-무모순]]이라 하자. Σ₁ 문장은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다.

1. Σ₁ 문장 $\exists v B$에서 $\Gamma \vdash_{L_A} \exists v B$이면 $\mathfrak{N} \models \exists v B$임을 보여라.
2. 그때 $\mathsf{Q} \vdash_{L_A} B(\underline{n}/v)$인 수 $n$이 있음을 보여라.
:::

:::solution
1. 유계 양화사와 Δ₀·Σ₁ 논리식의 (9)에 의해 $\operatorname{FV}(B) \subseteq \{v\}$이고, 모든 $n$에서 $B(\underline{n}/v)$는 Δ₀ 문장이다. $\mathfrak{N} \not\models \exists v B$라 하자. 같은 (9)에 의해 모든 $n$에서 $\mathfrak{N} \not\models B(\underline{n}/v)$이고, [[true-sigma1-sentences-are-provable-in-q|𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다]]의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} \neg B(\underline{n}/v)$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (3)에 의해 모든 $n$에서 $\Gamma \vdash_{L_A} \neg B(\underline{n}/v)$이다. 그러면 변수 $v$와 $L_A$-논리식 $B$가 ω-무모순의 정의의 (a), (b)를 함께 만족하므로 $\Gamma$가 ω-무모순이라는 것과 어긋난다. 그래서 $\mathfrak{N} \models \exists v B$이다.

2. 1과 유계 양화사와 Δ₀·Σ₁ 논리식의 (9)에 의해 $\mathfrak{N} \models B(\underline{n}/v)$인 $n$이 있다. $B(\underline{n}/v)$는 Δ₀ 문장이므로 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다의 (1)에 의해 $\mathsf{Q} \vdash_{L_A} B(\underline{n}/v)$이다.
:::

:::exercise[로서 문장을 더한 두 집합]
$\mathsf{Q}$에 [[rosser-theorem|로서의 정리]]를 써서 얻는 로서 문장 $R_{\mathsf{Q}}$를 잡고 $\Gamma_1 = \mathsf{Q} \cup \{R_{\mathsf{Q}}\}$, $\Gamma_2 = \mathsf{Q} \cup \{\neg R_{\mathsf{Q}}\}$로 둔다. "모든 문장을 가른다"는 [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 것이다.

1. $\Gamma_1$과 $\Gamma_2$가 둘 다 무모순임을 보여라.
2. $\Gamma_1$도 $\Gamma_2$도 모든 문장을 가르지 않음을 보여라.
3. $\mathfrak{N} \models \Gamma_1$이고 $\mathfrak{N} \not\models \Gamma_2$임을 보여라.
:::

:::solution
1. 결정가능한 공리 집합과 정리 전체의 (4)에 의해 유한집합 $\mathsf{Q}$는 결정가능하고, [[robinson-arithmetic|로빈슨 산술]]의 (4)에 의해 무모순이다. 로서의 정리의 (2), (3)에 의해 $\mathsf{Q} \nvdash R_{\mathsf{Q}}$이고 $\mathsf{Q} \nvdash \neg R_{\mathsf{Q}}$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)에 의해 $\mathsf{Q} \cup \{\neg R_{\mathsf{Q}}\} = \Gamma_2$는 무모순이고, 같은 (11)의 (iv)에 의해 $\mathsf{Q} \cup \{R_{\mathsf{Q}}\} = \Gamma_1$은 무모순이다.

2. $\Gamma_1$, $\Gamma_2$는 유한집합이므로 결정가능한 공리 집합과 정리 전체의 (4)에 의해 결정가능하고, $\mathsf{Q}$를 품는 $L_A$-문장의 집합이며, 1에 의해 무모순이다. 로서의 정리의 (4)에 의해 둘 다 모든 문장을 가르지 않는다. 각각에 대해 가르지 못하는 문장은 그 집합의 로서 문장 $R_{\Gamma_1}$, $R_{\Gamma_2}$이다.

3. 로서의 정리의 (5)에 의해 $\mathfrak{N} \models R_{\mathsf{Q}}$이고, 로빈슨 산술의 (2)에 의해 $\mathfrak{N} \models \mathsf{Q}$이므로 $\mathfrak{N} \models \Gamma_1$이다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{N} \not\models \neg R_{\mathsf{Q}}$이므로 $\mathfrak{N} \not\models \Gamma_2$이다. $\Gamma_2$는 무모순이지만 $\mathfrak{N}$에서 거짓인 문장을 품는다.
:::

:::exercise[참인 문장의 집합과 유한 개만 다른 집합]
$\mathfrak{N}$에서 참인 $L_A$-문장의 괴델 수 전체의 집합을 $T$라 하자. 정의가능은 [[definable-relation-in-standard-model|𝔑 에서 정의가능한 관계]]의 것이다.

1. $X \subseteq \mathbb{Z}_{\ge 0}$가 $\mathfrak{N}$에서 정의가능하면 $X - T$와 $T - X$ 가운데 적어도 하나는 무한집합임을 보여라.
2. 결정가능 집합과 계산 가능 열거 집합 $X$에서도 1이 성립함을 보여라.
:::

:::solution
1. 둘 다 유한집합이라 하자. 유한집합 $F = \{c_1, \dots, c_m\}$은 결정가능 집합이다. $m = 0$이면 $\emptyset$이고 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)과 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)의 $\operatorname{Const}^1_0$으로 특성함수가 원시 재귀이다. $m \ge 1$이면 $\{c_i\}$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 $x = c_i$인 $\langle x \rangle$ 전체로서 원시 재귀이고, 같은 (2)에 의해 그 합집합 $F$가 원시 재귀이다. 재귀 관계와 결정가능 집합의 (1), (7)에 의해 $F$는 결정가능 집합이다. 𝔑 에서 정의가능한 관계의 (2)에 의해 $X - T$와 $T - X$는 $\mathfrak{N}$에서 정의가능하다.

   $T = (X - (X - T)) \cup (T - X)$이고, $X - (X - T) = X \cap (\mathbb{Z}_{\ge 0} - (X - T))$이다. 𝔑 에서 정의가능한 관계의 (3)에 의해 정의가능한 집합은 여집합, 교집합, 합집합에 닫혀 있으므로 $T$는 $\mathfrak{N}$에서 정의가능하다. 이것은 [[tarski-undefinability-theorem|타르스키 정리]]의 (1)과 어긋난다.

2. 𝔑 에서 정의가능한 관계의 (2), (4)에 의해 결정가능 집합과 계산 가능 열거 집합은 $\mathfrak{N}$에서 정의가능하므로 1이 그대로 성립한다. 특히 $T$를 유한 개의 예외만 두고 맞히는 결정 절차는 없다.
:::

:::exercise[괴델 문장이 거짓인 모형]
$\Gamma \subseteq \mathrm{Sent}_{L_A}$가 결정가능하고 $\mathsf{Q} \subseteq \Gamma$이며 무모순이라 하자. $G_\Gamma$는 [[godel-first-incompleteness-theorem|괴델의 제1 불완전성 정리]]의 괴델 문장이다.

1. $\Gamma \cup \{\neg G_\Gamma\}$가 무모순임을 보여라.
2. 정의역이 가산이고 $\mathfrak{M} \models \Gamma$, $\mathfrak{M} \not\models G_\Gamma$인 $L_A$-구조 $\mathfrak{M}$이 있음을 보이고, 그런 $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아님을 보여라. 동형은 [[isomorphic-structures|구조의 동형과 같은 문장을 만족함]]의 것이다.
:::

:::solution
1. 괴델의 제1 불완전성 정리의 (2)에 의해 $\Gamma \nvdash G_\Gamma$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (11)의 (iii)에 의해 $\Gamma \cup \{\neg G_\Gamma\}$는 무모순이다.

2. [[completeness-theorem|완전성 정리]]의 (1)에 의해 $\Gamma \cup \{\neg G_\Gamma\}$는 정의역이 가산인 $L_A$-구조 $\mathfrak{M}$을 모형으로 갖는다. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (6)에 의해 $\mathfrak{M} \models \Gamma$이고, $\mathfrak{M} \models \neg G_\Gamma$이므로 같은 (4)의 (ii)에 의해 $\mathfrak{M} \not\models G_\Gamma$이다. 한편 괴델의 제1 불완전성 정리의 (5)에 의해 $\mathfrak{N} \models G_\Gamma$이다. $\mathfrak{M} \cong \mathfrak{N}$이면 구조의 동형과 같은 문장을 만족함의 (4)에 의해 두 구조에서 참인 $L_A$-문장이 같아야 하므로 어긋난다. 그래서 $\mathfrak{M}$은 $\mathfrak{N}$과 동형이 아니다.
:::
