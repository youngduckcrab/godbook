---
title: 무한대에서의 극한
title_en: Limit at Infinity
aliases: [무한대에서의 수렴, 음의 무한대에서의 극한, limit at infinity, limit at minus infinity]
kind: definition
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: 정의역이 위로 유계가 아닐 때, 모든 양수 ε 에 대하여 어떤 실수 K 보다 큰 정의역의 모든 점에서 함숫값이 L 과 ε 보다 가까우면 f 가 ∞ 에서 L 로 수렴한다고 하고, −∞ 도 같이 정의한다. 유일성과 기호, 정의역을 줄여도 극한이 같다는 것, 자연수 위의 함수에서는 수열의 극한과 같다는 것, 수열로 본 한 방향을 증명한다.
requires: [set, subset, open-sentence, quantifiers, negation-of-quantified-statements, negation-of-conditional, conditional-statement, logical-connectives, natural-numbers-are-infinite, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, absolute-value, triangle-inequality, upper-bound-and-supremum, real-valued-function, sequence, limit-of-sequence, limit-is-unique, basic-limits, sequences-and-continuity]
sources:
  - ref: lebl-basic-analysis
    loc: 3.5.1절 Definition 3.5.1, Proposition 3.5.2, Example 3.5.3, 3.5.4 (p.145), 그 뒤 문단과 Lemma 3.5.5 (p.146); 3.5.4절 연습문제 3.5.1, 3.5.7 (p.148)
    checked: original
    note: "출처의 Definition 3.5.1(p.145)은 모든 M ∈ ℝ 에 x ≥ M 인 x ∈ S 가 있을 때 ∞ 를 S 의 집적점이라 하고, 그때 모든 ε > 0 에 M 이 있어 x ∈ S, x ≥ M 이면 |f(x) − L| < ε 인 L 이 있으면 f(x) 가 L 로 수렴한다고 하며, −∞ 도 같게 한다. 이 항목은 ∞ 를 집적점이라 부르지 않고 조건을 'S 가 위로 유계가 아니다'로 쓰며, (1)이 둘이 같은 조건임을 보인다. 정의는 x ≥ M 대신 K < x 로 쓰고 (2)의 (iv)가 둘이 같은 뜻임을 보인다. 출처는 유일성(Proposition 3.5.2)의 증명을 연습문제 3.5.1 로 두고, 이 항목의 (4)와 (9)의 (iii)이 그것이다. 출처의 연습문제 3.5.7(p.148)은 S = ℕ 위의 f(n) = x_n 에서 lim_{n→∞} x_n 과 lim_{x→∞} f(x) 가 같은 것임을 보이라고 하고, (7)의 (i)이 그것이다. 확인 질문 'S = ℕ ∪ {x ∈ ℝ : x < 0} 위의 함수 f 가 ∞ 에서 L 로 수렴하는 것과 수열 (f(n)) 이 L 로 수렴하는 것은 같은가?'는 이 연습문제를 정의역이 ℕ 을 품는 집합으로 옮긴 같은 발상이다. 출처의 Lemma 3.5.5(p.146)는 lim_{x→∞} f(x) = L 인 것이 ∞ 로 가는 S 의 모든 수열에서 f(x_n) → L 인 것과 같다고 진술한다. 그 역방향의 증명은 n 마다 x ≥ n 인 점을 하나씩 x_n 으로 고르므로 이 항목은 싣지 않고, (8)은 앞 방향만 출처의 증명과 같은 길로 진술한다. ∞ 로 가는 수열은 출처의 Definition 2.3.9 의 기호 대신 그 뜻을 펼친 꼴로 적었다. 반례 '정수에서 0 이고 그 밖에서 1 인 함수'는 출처 p.146 의 문단이 수열 sin(πn) 의 극한은 0 이지만 함수 sin(πx) 의 x → ∞ 극한은 없다고 적는 것과 같은 발상이고, 극한이 없음을 값이 1 과 −1 인 두 점으로 보이는 Example 3.5.4(p.145)와 같은 논법이다. 확인 질문 '음수 위의 역수 함수는 ∞ 에서나 −∞ 에서 수렴하는가?'의 −∞ 에서의 계산은 출처 Example 3.5.3(p.145)이 1/(|x| + 1) 의 −∞ 에서의 극한을 독자에게 맡기는 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Limits at ±∞, Definition 2.1.7, Example 2.1.11, trench_real_analysis.tex:3407–3486; 연습문제 2.1.14–2.1.18, tex:4065–4099; 4.1 Sequences of Real Numbers, 소절 Sequences of Functional Values, Theorem 4.1.7, tex:13234–13248"
    checked: original
    note: "출처의 Definition 2.1.7 은 f 가 어떤 구간 (a, ∞) 에서 정의되어 있고 모든 ε > 0 에 x > β 이면 |f(x) − L| < ε 인 β 가 있을 때 lim_{x→∞} f(x) = L 이라 하고, −∞ 의 정의는 연습문제 2.1.14 로 둔다. 정의역에 구간을 요구하는 것이 이 항목보다 강하고, 부등식 x > β 는 이 항목의 K < x 와 같다. 출처의 소절 첫 문단(tex:3408–3411)은 D_f 가 위로 유계가 아니면 큰 양수 x 에서의 f 를 볼 수 있다고 적는다. 출처는 유일성과 사칙연산(Theorem 2.1.3, 2.1.4)이 x_0 를 ∞ 나 −∞ 로 바꾸어도 성립한다고 적고 그 증명을 연습문제 2.1.16 으로 둔다(tex:3442–3446, 4079–4082). 출처의 Theorem 4.1.7 은 lim_{x→∞} f(x) = L 이고 큰 n 에서 s_n = f(n) 이면 lim s_n = L 이라고 진술하며, (7)의 (ii)가 L 이 실수인 경우이다. 예시 '2 + x⁻¹ 의 무한대에서의 극한'은 유리식으로 정한 함수가 ∞ 에서 상수로 수렴함을 |f(x) − L| 을 x⁻¹ 의 배수로 눌러 보인다는 점에서 출처 Example 2.1.11(tex:3448–3486)의 g(x) = 2|x|/(1 + x) 와 같은 발상이다. 반례 '정수에서 0 이고 그 밖에서 1 인 함수'는 같은 Example 2.1.11(tex:3471–3473)이 sin x 는 모든 (τ, ∞) 에서 −1 과 1 사이의 모든 값을 가지므로 ∞ 에서 극한이 없다고 적는 것과 같은 결론이다. 확인 질문 '음수 위의 역수 함수는 ∞ 에서나 −∞ 에서 수렴하는가?'는 연습문제 2.1.17 (a)(1 − 1/x² 의 −∞ 에서의 극한)와 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
실함수, 상수함수와 제한은 [[real-valued-function]]의 것이고, 위로 유계·아래로 유계는 [[upper-bound-and-supremum]]의 것이며, 절댓값은 [[absolute-value]]의 것이다. 수열, 수열의 수렴과 기호 $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f : S \to \mathbb{R}$를 $S$ 위의 실함수, $L$을 실수라 하자.

**$\infty$에서의 수렴.** $S$가 위로 유계가 아니라 하자. $f$가 **$\infty$에서 $L$로 수렴한다**(converges to $L$ at $\infty$)는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어 $x \in S$이고 $K < x$인 모든 $x$에서 $|f(x) - L| < \varepsilon$일 때이다. [[quantifiers|한정 기호]]로 쓰면
$$
\begin{aligned}
&\forall \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \Rightarrow \exists K \in \mathbb{R},\ \forall x \in S, \\
&\qquad \bigl(K < x \Rightarrow |f(x) - L| < \varepsilon\bigr)\Bigr)
\end{aligned}
$$
가 참일 때이다. $K$는 $\varepsilon$마다 따로 골라도 된다. 이것을 "$x$가 $\infty$로 갈 때 $f(x)$가 $L$로 수렴한다"고도 말한다. $f$가 $\infty$에서 **수렴한다**는 것은 정확히 $f$가 $\infty$에서 어떤 실수로 수렴할 때이고, **발산한다**는 것은 정확히 수렴하지 않을 때이다. $S$가 위로 유계이면 이 말들을 쓰지 않는다. 여기서 $\infty$는 실수가 아니라 이 말의 일부이다.

**$-\infty$에서의 수렴.** $S$가 아래로 유계가 아니라 하자. $f$가 **$-\infty$에서 $L$로 수렴한다**(converges to $L$ at $-\infty$)는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 실수 $K$가 있어 $x \in S$이고 $x < K$인 모든 $x$에서 $|f(x) - L| < \varepsilon$일 때이다. $-\infty$에서 **수렴한다**, **발산한다**도 위와 같은 꼴로 정하고, $S$가 아래로 유계이면 이 말들을 쓰지 않는다.

**충분히 큰 $x$에서.** $S$가 위로 유계가 아닐 때, $S$의 원소 $x$에 관한 [[open-sentence|열린 문장]] $P(x)$가 **충분히 큰 $x$에서 성립한다**는 것은 정확히, 어떤 실수 $K$가 있어 $x \in S$이고 $K < x$인 모든 $x$에서 $P(x)$가 참일 때이다. 이 말로 쓰면, $f$가 $\infty$에서 $L$로 수렴하는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 "$|f(x) - L| < \varepsilon$"이 충분히 큰 $x$에서 성립할 때이다.

**극한의 기호.** 아래 (4)에 의해 $f$가 $\infty$에서 수렴하면 수렴하는 실수는 하나뿐이다. 그 수를 $f$의 $\infty$에서의 **극한**이라 하고 $\lim_{x \to \infty} f(x)$로 쓴다. 같은 꼴로 (9)의 (iii)에 의해 $-\infty$에서의 극한을 $\lim_{x \to -\infty} f(x)$로 쓴다. 실수 $L$에 대하여 "$\lim_{x \to \infty} f(x) = L$"은 정확히 $f$가 $\infty$에서 $L$로 수렴한다는 뜻이다. 두 기호의 $\infty$, $-\infty$는 실수가 아니라 기호의 일부이고, 발산할 때는 이 기호를 쓰지 않는다. $f$가 식 $f(x) = r(x)$로 정한 함수이면 $\lim_{x \to \infty} r(x)$로도 쓴다.

다음이 성립한다. (2)–(6)에서는 $S$가 위로 유계가 아니라 한다.

1. (위로 유계가 아니라는 것) $S$가 위로 유계가 아닌 것은 정확히 모든 실수 $M$에 대하여 $M < x$인 $x \in S$가 있을 때이고, 또 정확히 모든 실수 $M$에 대하여 $M \le x$인 $x \in S$가 있을 때이다.
2. (충분히 큰 $x$에서 성립하는 조건) $P(x)$, $Q(x)$를 $S$의 원소 $x$에 관한 열린 문장이라 하자.
   - (i) $P(x)$와 $Q(x)$가 각각 충분히 큰 $x$에서 성립하면 "$P(x)$이고 $Q(x)$"도 충분히 큰 $x$에서 성립한다.
   - (ii) $P(x)$가 충분히 큰 $x$에서 성립하면 집합 $\{x \in S : P(x)\}$는 위로 유계가 아니다. 특히 $P(x)$가 참인 $x \in S$가 있다.
   - (iii) (더 큰 $K$) 실수 $K$가 "$x \in S$이고 $K < x$이면 $P(x)$"를 만족하고 $K \le K'$이면 $K'$도 그렇다. 따라서 그런 $K$는 주어진 실수 $a$ 이상으로 잡을 수 있고, 자연수로도 잡을 수 있다.
   - (iv) ($\le$로 쓰기) $P(x)$가 충분히 큰 $x$에서 성립하는 것은 정확히, 어떤 실수 $K$가 있어 $x \in S$이고 $K \le x$인 모든 $x$에서 $P(x)$가 참일 때이다.
   - (v) $S$의 모든 원소 $x$에서 $P(x)$가 참이면 $P(x)$는 충분히 큰 $x$에서 성립한다.
3. ($L$로 수렴하지 않는다는 것) $f$가 $\infty$에서 $L$로 수렴하지 않는 것은 정확히
   $$
   \begin{aligned}
   &\exists \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \land \forall K \in \mathbb{R}, \\
   &\qquad \exists x \in S,\ \bigl(K < x \land {} \\
   &\qquad\qquad |f(x) - L| \ge \varepsilon\bigr)\Bigr)
   \end{aligned}
   $$
   가 참일 때이다. 곧 어떤 양의 실수 $\varepsilon$이 있어, 모든 실수 $K$에 대하여 $K < x$이고 $|f(x) - L| \ge \varepsilon$인 $x \in S$가 있을 때이다.
4. (유일성) $f$가 $\infty$에서 $L$로 수렴하고 실수 $L'$으로도 수렴하면 $L = L'$이다.
5. (상수함수) $S$ 위의 값이 $k$인 상수함수는 $\infty$에서 $k$로 수렴한다. 곧 $\lim_{x \to \infty} k = k$이다.
6. (같은 값, 제한, 정의역 줄이기)
   - (i) $g : S \to \mathbb{R}$가 실함수이고 "$f(x) = g(x)$"가 충분히 큰 $x$에서 성립하면, $f$가 $\infty$에서 $L$로 수렴하는 것은 정확히 $g$가 $\infty$에서 $L$로 수렴할 때이다.
   - (ii) $A \subseteq S$가 위로 유계가 아니고 $f$가 $\infty$에서 $L$로 수렴하면, $f|_A$도 $\infty$에서 $L$로 수렴한다.
   - (iii) $a$가 실수이고 $A = \{x \in S : a < x\}$이면, $A$는 위로 유계가 아니고, $f$가 $\infty$에서 $L$로 수렴하는 것은 정확히 $f|_A$가 $\infty$에서 $L$로 수렴할 때이다.
7. (수열의 극한과 같다) $\mathbb{N}$은 $\mathbb{R}$의 부분집합으로서 위로 유계가 아니다.
   - (i) $h : \mathbb{N} \to \mathbb{R}$는 $\mathbb{N}$ 위의 실함수이면서 $n$번째 항이 $h(n)$인 수열이다. $h$가 이 항목의 뜻으로 $\infty$에서 $L$로 수렴하는 것은 정확히 수열 $(h(n))$이 [[limit-of-sequence]]의 뜻으로 $L$로 수렴할 때이고, 이때 $\lim_{x \to \infty} h(x) = \lim_{n \to \infty} h(n)$이다.
   - (ii) $\mathbb{N} \subseteq S$이고 $f$가 $\infty$에서 $L$로 수렴하면, $n$번째 항이 $f(n)$인 수열은 $L$로 수렴한다.
   - (iii) $E \subseteq \mathbb{N}$이 위로 유계가 아니고 수열 $(x_n)$이 $L$로 수렴하면, 함수 $x : \mathbb{N} \to \mathbb{R}$의 제한 $x|_E : E \to \mathbb{R}$는 $\infty$에서 $L$로 수렴한다.
8. (수열로 보기) $S$가 위로 유계가 아니고 $f$가 $\infty$에서 $L$로 수렴한다고 하자. [[sequence|수열]] $(x_n)$이 모든 자연수 $n$에서 $x_n \in S$이고, 모든 실수 $K$에 대하여 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $K < x_n$이면, 수열 $(f(x_n))$은 $L$로 수렴한다.
9. ($-\infty$) 
   - (i) $S$가 아래로 유계가 아닌 것은 정확히 모든 실수 $M$에 대하여 $x < M$인 $x \in S$가 있을 때이다.
   - (ii) $T = \{t \in \mathbb{R} : -t \in S\}$로 두고 $\varphi(t) = f(-t)$로 정한 $\varphi : T \to \mathbb{R}$를 생각하자. $S$가 아래로 유계가 아닌 것은 정확히 $T$가 위로 유계가 아닐 때이고, 이때 $f$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 $\varphi$가 $\infty$에서 $L$로 수렴할 때이다.
   - (iii) (유일성) $S$가 아래로 유계가 아니고 $f$가 $-\infty$에서 $L$로 수렴하고 실수 $L'$으로도 수렴하면 $L = L'$이다.
   - (iv) $S$가 아래로 유계가 아니라 하자. $g : S \to \mathbb{R}$가 실함수이고 실수 $K_0$이 있어 $x \in S$, $x < K_0$인 모든 $x$에서 $f(x) = g(x)$이면, $f$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 $g$이 그럴 때이다. $A \subseteq S$가 아래로 유계가 아니고 $f$가 $-\infty$에서 $L$로 수렴하면 $f|_A$도 그렇다. $a$가 실수이고 $A = \{x \in S : x < a\}$이면, $A$는 아래로 유계가 아니고, $f$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 $f|_A$가 $-\infty$에서 $L$로 수렴할 때이다.
:::

:::english
Real-valued functions, constant functions and restrictions are as in [[real-valued-function]]; bounded above and bounded below are as in [[upper-bound-and-supremum]]; absolute value is as in [[absolute-value]]. Sequences, convergence of sequences and the symbol $\lim_{n \to \infty}$ are as in [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]. Let $S$ be a subset of $\mathbb{R}$, $f : S \to \mathbb{R}$ a real-valued function on $S$, and $L$ a real number.

**Convergence at $\infty$.** Suppose $S$ is not bounded above. We say $f$ **converges to $L$ at $\infty$** exactly when for every positive real number $\varepsilon$ there is a real number $K$ such that $|f(x) - L| < \varepsilon$ for every $x \in S$ with $K < x$. With [[quantifiers]], this is exactly when
$$
\begin{aligned}
&\forall \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \Rightarrow \exists K \in \mathbb{R},\ \forall x \in S, \\
&\qquad \bigl(K < x \Rightarrow |f(x) - L| < \varepsilon\bigr)\Bigr)
\end{aligned}
$$
is true. The number $K$ may be chosen separately for each $\varepsilon$. We also say "$f(x)$ converges to $L$ as $x$ goes to $\infty$". We say $f$ **converges** at $\infty$ exactly when $f$ converges at $\infty$ to some real number, and **diverges** exactly when it does not converge. If $S$ is bounded above, these words are not used. Here $\infty$ is not a real number but part of the phrase.

**Convergence at $-\infty$.** Suppose $S$ is not bounded below. We say $f$ **converges to $L$ at $-\infty$** exactly when for every positive real number $\varepsilon$ there is a real number $K$ such that $|f(x) - L| < \varepsilon$ for every $x \in S$ with $x < K$. **Converges** and **diverges** at $-\infty$ are defined in the same way as above, and these words are not used if $S$ is bounded below.

**For large $x$.** When $S$ is not bounded above, an [[open-sentence|open sentence]] $P(x)$ about elements $x$ of $S$ **holds for large $x$** exactly when there is a real number $K$ such that $P(x)$ is true for every $x \in S$ with $K < x$. In these words, $f$ converges to $L$ at $\infty$ exactly when for every positive real number $\varepsilon$, "$|f(x) - L| < \varepsilon$" holds for large $x$.

**Notation for the limit.** By (4) below, if $f$ converges at $\infty$, the real number it converges to is unique. That number is called the **limit** of $f$ at $\infty$ and is written $\lim_{x \to \infty} f(x)$. In the same way, by (9)(iii), the limit at $-\infty$ is written $\lim_{x \to -\infty} f(x)$. For a real number $L$, "$\lim_{x \to \infty} f(x) = L$" means exactly that $f$ converges to $L$ at $\infty$. In both symbols, $\infty$ and $-\infty$ are not real numbers but part of the symbol, and the symbols are not used when $f$ diverges. When $f$ is defined by a formula $f(x) = r(x)$, we also write $\lim_{x \to \infty} r(x)$.

The following hold. In (2)–(6), $S$ is assumed not bounded above.

1. (Not bounded above) $S$ is not bounded above exactly when for every real number $M$ there is an $x \in S$ with $M < x$, and also exactly when for every real number $M$ there is an $x \in S$ with $M \le x$.
2. (Conditions holding for large $x$) Let $P(x)$, $Q(x)$ be open sentences about elements $x$ of $S$.
   - (i) If $P(x)$ and $Q(x)$ each hold for large $x$, then "$P(x)$ and $Q(x)$" holds for large $x$.
   - (ii) If $P(x)$ holds for large $x$, then the set $\{x \in S : P(x)\}$ is not bounded above. In particular there is an $x \in S$ with $P(x)$ true.
   - (iii) (A larger $K$) If a real number $K$ satisfies "if $x \in S$ and $K < x$, then $P(x)$" and $K \le K'$, then $K'$ does too. Hence such a $K$ can be taken at least a given real number $a$, and can be taken to be a natural number.
   - (iv) (With $\le$) $P(x)$ holds for large $x$ exactly when there is a real number $K$ such that $P(x)$ is true for every $x \in S$ with $K \le x$.
   - (v) If $P(x)$ is true for every element $x$ of $S$, then $P(x)$ holds for large $x$.
3. (Not converging to $L$) $f$ does not converge to $L$ at $\infty$ exactly when
   $$
   \begin{aligned}
   &\exists \varepsilon \in \mathbb{R},\ \Bigl(\varepsilon > 0 \land \forall K \in \mathbb{R}, \\
   &\qquad \exists x \in S,\ \bigl(K < x \land {} \\
   &\qquad\qquad |f(x) - L| \ge \varepsilon\bigr)\Bigr)
   \end{aligned}
   $$
   is true; that is, exactly when there is a positive real number $\varepsilon$ such that for every real number $K$ there is an $x \in S$ with $K < x$ and $|f(x) - L| \ge \varepsilon$.
4. (Uniqueness) If $f$ converges to $L$ at $\infty$ and also to a real number $L'$, then $L = L'$.
5. (Constant functions) The constant function on $S$ with value $k$ converges to $k$ at $\infty$; that is, $\lim_{x \to \infty} k = k$.
6. (Equal values, restriction, shrinking the domain)
   - (i) If $g : S \to \mathbb{R}$ is a real-valued function and "$f(x) = g(x)$" holds for large $x$, then $f$ converges to $L$ at $\infty$ exactly when $g$ converges to $L$ at $\infty$.
   - (ii) If $A \subseteq S$ is not bounded above and $f$ converges to $L$ at $\infty$, then $f|_A$ also converges to $L$ at $\infty$.
   - (iii) If $a$ is a real number and $A = \{x \in S : a < x\}$, then $A$ is not bounded above, and $f$ converges to $L$ at $\infty$ exactly when $f|_A$ converges to $L$ at $\infty$.
7. (Agreement with limits of sequences) $\mathbb{N}$ is not bounded above as a subset of $\mathbb{R}$.
   - (i) A function $h : \mathbb{N} \to \mathbb{R}$ is both a real-valued function on $\mathbb{N}$ and the sequence whose $n$th term is $h(n)$. Then $h$ converges to $L$ at $\infty$ in the sense of this entry exactly when the sequence $(h(n))$ converges to $L$ in the sense of [[limit-of-sequence]], and in that case $\lim_{x \to \infty} h(x) = \lim_{n \to \infty} h(n)$.
   - (ii) If $\mathbb{N} \subseteq S$ and $f$ converges to $L$ at $\infty$, then the sequence whose $n$th term is $f(n)$ converges to $L$.
   - (iii) If $E \subseteq \mathbb{N}$ is not bounded above and a sequence $(x_n)$ converges to $L$, then the restriction $x|_E : E \to \mathbb{R}$ of the function $x : \mathbb{N} \to \mathbb{R}$ converges to $L$ at $\infty$.
8. (Via sequences) Suppose $S$ is not bounded above and $f$ converges to $L$ at $\infty$. If a [[sequence]] $(x_n)$ satisfies $x_n \in S$ for every natural number $n$ and, for every real number $K$, there is a natural number $N$ with $K < x_n$ for every natural number $n \ge N$, then the sequence $(f(x_n))$ converges to $L$.
9. ($-\infty$)
   - (i) $S$ is not bounded below exactly when for every real number $M$ there is an $x \in S$ with $x < M$.
   - (ii) Let $T = \{t \in \mathbb{R} : -t \in S\}$ and consider $\varphi : T \to \mathbb{R}$ defined by $\varphi(t) = f(-t)$. Then $S$ is not bounded below exactly when $T$ is not bounded above, and in that case $f$ converges to $L$ at $-\infty$ exactly when $\varphi$ converges to $L$ at $\infty$.
   - (iii) (Uniqueness) If $S$ is not bounded below and $f$ converges to $L$ at $-\infty$ and also to a real number $L'$, then $L = L'$.
   - (iv) Suppose $S$ is not bounded below. If $g : S \to \mathbb{R}$ is a real-valued function and there is a real number $K_0$ with $f(x) = g(x)$ for every $x \in S$ with $x < K_0$, then $f$ converges to $L$ at $-\infty$ exactly when $g$ does. If $A \subseteq S$ is not bounded below and $f$ converges to $L$ at $-\infty$, then so does $f|_A$. If $a$ is a real number and $A = \{x \in S : x < a\}$, then $A$ is not bounded below, and $f$ converges to $L$ at $-\infty$ exactly when $f|_A$ converges to $L$ at $-\infty$.
:::

## 직관

수열의 극한은 "어느 번호부터의 모든 항이 $L$에 가깝다"였습니다. 무한대에서의 극한은 번호 대신 실수 $K$를 씁니다. "$K$보다 큰 정의역의 모든 점에서 함숫값이 $L$에 가깝다"는 것입니다. 허용 오차 $\varepsilon$이 주어지면 그만큼 가까워지는 문턱 $K$를 찾아야 하고, 이것이 한정 기호의 순서 "모든 $\varepsilon$, 어떤 $K$"입니다. 긴 선로 위를 달리는 기차에 비유하면, 기차가 문턱 $K$를 지난 뒤에는 늘 목표의 높이 $L$에서 $\varepsilon$ 안에 머문다는 것입니다. 비유가 맞지 않는 곳은, 기차가 선로의 모든 점을 지나는 데 반해 정의역은 군데군데 비어 있을 수 있다는 것입니다. 정의는 정의역의 점만 봅니다.

정의역이 위로 유계가 아니어야 하는 까닭은 유일성 (4)에 있습니다. 증명은 $K$보다 큰 정의역의 점을 하나 잡아 $L$과 $L'$이 모두 그 점의 함숫값에 가깝다는 것으로 둘이 같음을 보이는데, 그런 점이 있다는 것이 "위로 유계가 아니다"의 뜻입니다((1), (2)의 (ii)). 정의역이 위로 유계이면 $K$를 상계로 잡을 때 조건이 아무 $L$에 대해서나 참이 되어 버립니다.

수열은 $\mathbb{N}$ 위의 함수이므로, $\mathbb{N}$ 위에서는 이 정의와 수열의 극한이 같은 대상에 대한 두 정의가 됩니다. (7)의 (i)은 둘이 같다는 것입니다. 실수 전체에서 정의된 함수에서는, 자연수에서의 값의 수열이 수렴해도 함수가 수렴하지 않을 수 있습니다(아래 반례).

## 성질의 증명

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (8)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호, "실함수 (6)"은 [[real-valued-function]]의 번호, "아르키메데스 (1)"은 [[archimedean-property]]의 번호, "이 항목의 (2)"는 위 진술의 번호이다. 먼저 한 사실을 본다.

- (ㄱ) 실수 $p$, $q$에 대하여 $\max\{p, q\}$는 절댓값 (10)에 의해 $p$ 이상이고 $q$ 이상이며, 실수 $x$가 $\max\{p, q\} < x$이면 순서 성질 (1)의 (v)에 의해 $p < x$이고 $q < x$이다. $\min\{p, q\}$는 $p$ 이하이고 $q$ 이하이며, $x < \min\{p, q\}$이면 $x < p$이고 $x < q$이다.

**1의 증명.** [[upper-bound-and-supremum]]의 정의에 의해 $S$가 위로 유계가 아닌 것은 정확히 "어떤 실수 $M$이 있어 모든 $x \in S$에서 $x \le M$"이 거짓일 때이다. [[negation-of-quantified-statements]]의 2와 1에 의해 이것은 정확히 "모든 실수 $M$에 대하여 $x \le M$이 아닌 $x \in S$가 있다"일 때이고, 순서 성질 (1)의 (iii)에 의해 "$x \le M$이 아니다"는 "$M < x$"이다. 둘째 꼴: $M < x$이면 $M \le x$이므로 첫째 꼴에서 둘째 꼴이 나온다. 거꾸로 둘째 꼴이 성립한다고 하고 실수 $M$을 잡는다. 순서 성질 (5)의 (ii)와 (2)의 (ii)에 의해 $M < M + 1$이고, 둘째 꼴을 $M + 1$에 쓰면 $M + 1 \le x$인 $x \in S$가 있으며, 순서 성질 (1)의 (v)에 의해 $M < x$이다.

**2의 증명.** (i) $x \in S$, $K_1 < x$이면 $P(x)$가 참인 실수 $K_1$과, 같은 꼴로 $Q(x)$에 대한 $K_2$가 있다. $K = \max\{K_1, K_2\}$로 두면 (ㄱ)에 의해 $x \in S$, $K < x$이면 $K_1 < x$, $K_2 < x$이므로 $P(x)$와 $Q(x)$가 모두 참이다.

(ii) $x \in S$, $K < x$이면 $P(x)$가 참인 실수 $K$가 있다. 실수 $M$을 잡고 $M' = \max\{M, K\}$로 둔다. (1)에 의해 $M' < x$인 $x \in S$가 있고, (ㄱ)에 의해 $M < x$, $K < x$이므로 $P(x)$가 참이다. 곧 $x \in \{x \in S : P(x)\}$이고 $M < x$이다. $M$은 임의였으므로 (1)을 그 집합에 쓰면 그 집합은 위로 유계가 아니다. 둘째 문장은 $M = 0$으로 둔 것이다.

(iii) $x \in S$이고 $K' < x$이면 $K \le K' < x$이므로 순서 성질 (1)의 (v)에 의해 $K < x$이고 $P(x)$가 참이다. 실수 $a$에 대하여 $K' = \max\{K, a\}$는 (ㄱ)에 의해 $K$ 이상이고 $a$ 이상이다. 아르키메데스 (1)에 의해 $K < n$인 자연수 $n$이 있고, $K' = n$으로 두면 $K \le K'$이다.

(iv) $P(x)$가 충분히 큰 $x$에서 성립하면, $x \in S$, $K < x$일 때 $P(x)$가 참인 $K$가 있다. $x \in S$이고 $K + 1 \le x$이면 $K < K + 1$(순서 성질 (5)의 (ii), (2)의 (ii))과 순서 성질 (1)의 (v)에 의해 $K < x$이므로 $P(x)$가 참이다. 곧 $K + 1$이 둘째 꼴의 수이다. 거꾸로 $x \in S$, $K \le x$일 때 $P(x)$가 참인 $K$가 있으면, $x \in S$이고 $K < x$이면 $K \le x$이므로 $P(x)$가 참이다.

(v) $K = 0$으로 두면 된다.

**3의 증명.** 정의의 명제를 바깥부터 부정한다. [[limit-of-a-function]]의 (1)의 증명과 같은 까닭으로, 각 단계에서 명제의 한 부분을 모든 값에서 진릿값이 같은 것으로 바꾸어도 전체의 진릿값은 그대로이다(한정 명제의 진릿값은 [[quantifiers]]의 규칙에 의해, 결합한 명제의 진릿값은 [[conditional-statement]], [[logical-connectives]]의 진리표에 의해 각 부분의 진릿값으로만 정해진다).

- [[negation-of-quantified-statements]]의 1과 [[negation-of-conditional]]에 의해, "$\forall \varepsilon \in \mathbb{R},\ (\varepsilon > 0 \Rightarrow A)$"의 부정은 "$\exists \varepsilon \in \mathbb{R},\ (\varepsilon > 0 \land \lnot A)$"와 진릿값이 같다. 여기서 $A$는 "$\exists K \in \mathbb{R},\ B$"이다.
- [[negation-of-quantified-statements]]의 2에 의해 $\lnot A$는 "$\forall K \in \mathbb{R},\ \lnot B$"와 진릿값이 같다.
- $B$는 "$\forall x \in S,\ (K < x \Rightarrow D(x))$"이고 $D(x)$는 "$|f(x) - L| < \varepsilon$"이다. [[negation-of-quantified-statements]]의 1과 [[negation-of-conditional]]에 의해 $\lnot B$는 "$\exists x \in S,\ (K < x \land \lnot D(x))$"와 진릿값이 같다.
- 순서 성질 (1)의 (iii)에 의해 $\lnot D(x)$는 $|f(x) - L| \ge \varepsilon$과 같다.

이것들을 이어 붙이면 (3)의 명제를 얻는다.

**4의 증명.** 양의 실수 $\varepsilon$을 잡는다. 순서 성질 (8)에 의해 $\varepsilon 2^{-1}$은 양수이고, (K3), (K4), (K7)의 $1 + 1 = 2$, (K1), (K8)의 (iii)에 의해 $\varepsilon 2^{-1} + \varepsilon 2^{-1} = \varepsilon(2^{-1}(1 + 1)) = \varepsilon$이다. 정의에 의해 "$|f(x) - L| < \varepsilon 2^{-1}$"과 "$|f(x) - L'| < \varepsilon 2^{-1}$"은 각각 충분히 큰 $x$에서 성립하고, (2)의 (i), (ii)에 의해 두 부등식이 모두 성립하는 $x \in S$가 있다. [[triangle-inequality|삼각부등식]]의 (4)를 $L$, $f(x)$, $L'$에 쓰고 절댓값 (3)을 쓰면
$$
\begin{aligned}
|L - L'| &\le |f(x) - L| + |f(x) - L'| \\
&< \varepsilon 2^{-1} + \varepsilon 2^{-1} = \varepsilon
\end{aligned}
$$
이다(순서 성질 (2)의 (iv)와 (1)의 (v)). 따라서 $|L - L'| \le \varepsilon$이다. $\varepsilon$은 임의의 양수였으므로 순서 성질 (9)에 의해 $|L - L'| \le 0$이고, 절댓값 (2)에 의해 $0 \le |L - L'|$이므로 같은 (9)의 둘째 문장에 의해 $|L - L'| = 0$이다. 절댓값 (2)와 (K12)의 (v)에 의해 $L = L'$이다. 기호 문단은 이 결과에 기댄다.

**5의 증명.** 값이 $k$인 상수함수 $u$와 양수 $\varepsilon$에 대하여, 모든 $x \in S$에서 (K8)의 (ii)와 절댓값 (2)에 의해 $|u(x) - k| = |0| = 0 < \varepsilon$이다. (2)의 (v)에 의해 "$|u(x) - k| < \varepsilon$"은 충분히 큰 $x$에서 성립한다.

**6의 증명.** (i) $x \in S$, $K_0 < x$이면 $f(x) = g(x)$인 실수 $K_0$이 있다. $f$가 $\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $x \in S$, $K < x$이면 $|f(x) - L| < \varepsilon$인 $K$가 있다. $K' = \max\{K, K_0\}$로 두면 (ㄱ)에 의해 $x \in S$, $K' < x$이면 $|g(x) - L| = |f(x) - L| < \varepsilon$이다. 따라서 $g$도 $\infty$에서 $L$로 수렴한다. "$g(x) = f(x)$"도 같은 $K_0$으로 충분히 큰 $x$에서 성립하므로, 같은 논법에서 $f$와 $g$를 바꾸면 거꾸로도 성립한다.

(ii) 양수 $\varepsilon$에 대하여 $x \in S$, $K < x$이면 $|f(x) - L| < \varepsilon$인 $K$가 있다. $x \in A$이고 $K < x$이면 $A \subseteq S$이므로 $x \in S$이고, 실함수 (6)에 의해 $|f|_A(x) - L| = |f(x) - L| < \varepsilon$이다. $A$는 위로 유계가 아니므로 정의에 의해 $f|_A$는 $\infty$에서 $L$로 수렴한다.

(iii) $A$는 $S$의 부분집합이다. 실수 $M$을 잡고 $M' = \max\{M, a\}$로 두면, (1)에 의해 $M' < x$인 $x \in S$가 있고 (ㄱ)에 의해 $a < x$, $M < x$이므로 $x \in A$이다. 따라서 (1)에 의해 $A$는 위로 유계가 아니다. $f$가 $\infty$에서 $L$로 수렴하면 (ii)에 의해 $f|_A$도 그렇다. 거꾸로 $f|_A$가 $\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $x \in A$, $K' < x$이면 $|f|_A(x) - L| < \varepsilon$인 $K'$이 있다. $K = \max\{K', a\}$로 두면, $x \in S$, $K < x$일 때 (ㄱ)에 의해 $a < x$이므로 $x \in A$이고, $K' < x$이므로 실함수 (6)에 의해 $|f(x) - L| = |f|_A(x) - L| < \varepsilon$이다.

**7의 증명.** 첫 문장은 아르키메데스 (1)이다.

(i) [[sequence]]의 정의에 의해 함수 $h : \mathbb{N} \to \mathbb{R}$는 수열이고 $n$번째 항은 $h(n)$이다. $h$가 $\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡는다. $n \in \mathbb{N}$이고 $K < n$이면 $|h(n) - L| < \varepsilon$인 실수 $K$가 있다. 아르키메데스 (1)에 의해 $K < M$인 자연수 $M$이 있다. $n$이 $M$ 이상인 자연수이면 순서 성질 (10)에 의해 실수로서도 $M \le n$이므로 순서 성질 (1)의 (v)에 의해 $K < n$이고, $|h(n) - L| < \varepsilon$이다. 따라서 [[limit-of-sequence]]의 정의에 의해 수열 $(h(n))$은 $L$로 수렴한다. 거꾸로 수열 $(h(n))$이 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $M$ 이상인 모든 자연수 $n$에서 $|h(n) - L| < \varepsilon$인 자연수 $M$이 있다. 순서 성질 (10)에 의해 자연수 $n$에 대하여 실수로서 $M \le n$인 것은 정수로서 $n \ge M$인 것과 같으므로, $n \in \mathbb{N}$이고 $M \le n$이면 $|h(n) - L| < \varepsilon$이다. (2)의 (iv)를 $K = M$으로 쓰면 "$|h(x) - L| < \varepsilon$"은 충분히 큰 $x$에서 성립한다. 따라서 $h$는 $\infty$에서 $L$로 수렴한다. 둘째 문장: 두 기호는 [[limit-is-unique|수열의 극한의 유일성]]과 위 기호 문단에 의해 각각 하나뿐인 극한을 가리키고, 이제 보인 것에 의해 둘 다 같은 $L$이다.

(ii) $\mathbb{N}$은 위로 유계가 아니므로 (6)의 (ii)에 의해 $f|_{\mathbb{N}} : \mathbb{N} \to \mathbb{R}$는 $\infty$에서 $L$로 수렴하고, (i)에 의해 $n$번째 항이 $f|_{\mathbb{N}}(n)$인 수열은 $L$로 수렴한다. 실함수 (6)에 의해 $f|_{\mathbb{N}}(n) = f(n)$이므로, [[sequence]]의 진술의 수열의 같음에 의해 이 수열은 $n$번째 항이 $f(n)$인 수열이다.

(iii) (i)을 $h = x$에 쓰면 $x : \mathbb{N} \to \mathbb{R}$는 $\infty$에서 $L$로 수렴하고, $E$는 위로 유계가 아니므로 (6)의 (ii)에 의해 $x|_E$도 그렇다.

**8의 증명.** 모든 항이 $S$에 속하므로, [[sequences-and-continuity]]의 진술 첫 문단에 의해 $(f(x_n))$은 $n$번째 항이 $f(x_n)$인 수열이다. 양수 $\varepsilon$에 대하여 $x \in S$, $K < x$이면 $|f(x) - L| < \varepsilon$인 실수 $K$가 있다. 가정을 이 $K$에 쓰면 $N$ 이상인 모든 자연수 $n$에서 $K < x_n$인 자연수 $N$이 있고, $x_n \in S$이므로 그런 $n$에서 $|f(x_n) - L| < \varepsilon$이다. 따라서 [[limit-of-sequence]]의 정의에 의해 $(f(x_n))$은 $L$로 수렴한다.

**9의 증명.** (i) [[upper-bound-and-supremum]]의 정의에 의해 $S$가 아래로 유계가 아닌 것은 정확히 "어떤 실수 $M$이 있어 모든 $x \in S$에서 $M \le x$"가 거짓일 때이고, (1)의 증명과 같이 [[negation-of-quantified-statements]]의 2와 1, 순서 성질 (1)의 (iii)에 의해 정확히 모든 실수 $M$에 대하여 $x < M$인 $x \in S$가 있을 때이다.

(ii) $t \in T$이면 $-t \in S$이므로 $f(-t)$는 실수 하나로 정해지고, 실함수 (1)에 의해 $\varphi$는 $T$ 위의 실함수이다. 실수 $x$에 대하여 (K9)에 의해 $-(-x) = x$이므로, $x \in S$인 것은 정확히 $-x \in T$일 때이다.

$S$가 아래로 유계가 아니라 하고 실수 $M$을 잡는다. (i)에 의해 $x < -M$인 $x \in S$가 있다. $t = -x$로 두면 $-t = x \in S$이므로 $t \in T$이고, 순서 성질 (3)의 (iii)과 (K9)의 $-(-M) = M$에 의해 $M < -x = t$이다. (1)에 의해 $T$는 위로 유계가 아니다. 거꾸로 $T$가 위로 유계가 아니라 하고 실수 $M$을 잡으면, (1)에 의해 $-M < t$인 $t \in T$가 있다. $x = -t$로 두면 $x \in S$이고 순서 성질 (3)의 (iii)에 의해 $x = -t < -(-M) = M$이다. (i)에 의해 $S$는 아래로 유계가 아니다.

$f$가 $-\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $x \in S$, $x < K$이면 $|f(x) - L| < \varepsilon$인 $K$가 있다. $t \in T$이고 $-K < t$이면 $-t \in S$이고 순서 성질 (3)의 (iii)에 의해 $-t < K$이므로 $|\varphi(t) - L| = |f(-t) - L| < \varepsilon$이다. 따라서 $\varphi$는 $\infty$에서 $L$로 수렴한다. 거꾸로 $\varphi$가 $\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $t \in T$, $K' < t$이면 $|\varphi(t) - L| < \varepsilon$인 $K'$이 있다. $x \in S$이고 $x < -K'$이면 $-x \in T$이고 순서 성질 (3)의 (iii)에 의해 $K' < -x$이므로 $|f(x) - L| = |f(-(-x)) - L| = |\varphi(-x) - L| < \varepsilon$이다. 따라서 $f$는 $-\infty$에서 $L$로 수렴한다.

(iii) (ii)에 의해 $T$는 위로 유계가 아니고 $\varphi$는 $\infty$에서 $L$과 $L'$으로 수렴하므로, (4)에 의해 $L = L'$이다. 기호 문단의 $\lim_{x \to -\infty}$는 이 결과에 기댄다.

(iv) 첫 문장: $f$가 $-\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $x \in S$, $x < K$이면 $|f(x) - L| < \varepsilon$인 $K$가 있다. $K' = \min\{K, K_0\}$으로 두면 (ㄱ)에 의해 $x \in S$, $x < K'$이면 $x < K$이고 $x < K_0$이므로 $|g(x) - L| = |f(x) - L| < \varepsilon$이다. 따라서 $g$은 $-\infty$에서 $L$로 수렴한다. 같은 $K_0$으로 $x \in S$, $x < K_0$이면 $g(x) = f(x)$이므로, 이 논법에서 $f$와 $g$을 바꾸면 거꾸로도 성립한다.

둘째 문장: 양수 $\varepsilon$에 대하여 $x \in S$, $x < K$이면 $|f(x) - L| < \varepsilon$인 $K$가 있다. $x \in A$이고 $x < K$이면 $x \in S$이므로 실함수 (6)에 의해 $|f|_A(x) - L| = |f(x) - L| < \varepsilon$이다. $A$는 아래로 유계가 아니므로 정의에 의해 $f|_A$는 $-\infty$에서 $L$로 수렴한다.

셋째 문장: 실수 $M$을 잡고 $M' = \min\{M, a\}$로 두면, (i)에 의해 $x < M'$인 $x \in S$가 있고 (ㄱ)에 의해 $x < a$, $x < M$이므로 $x \in A$이다. (i)에 의해 $A$는 아래로 유계가 아니다. $f$가 $-\infty$에서 $L$로 수렴하면 둘째 문장에 의해 $f|_A$도 그렇다. 거꾸로 $f|_A$가 $-\infty$에서 $L$로 수렴한다고 하고 양수 $\varepsilon$을 잡으면, $x \in A$, $x < K'$이면 $|f|_A(x) - L| < \varepsilon$인 $K'$이 있다. $K = \min\{K', a\}$로 두면, $x \in S$, $x < K$일 때 (ㄱ)에 의해 $x < a$이므로 $x \in A$이고, $x < K'$이므로 실함수 (6)에 의해 $|f(x) - L| = |f|_A(x) - L| < \varepsilon$이다. $\blacksquare$
:::

## 예시와 반례

:::example[2 + x⁻¹ 의 무한대에서의 극한]
$S = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $f(x) = (2x + 1)x^{-1}$로 정한 $f : S \to \mathbb{R}$를 봅니다. 아래 "순서 성질"은 [[order-properties-of-reals]]의 번호입니다. 실수 $M$에 대하여 $x = \max\{M, 0\} + 1$로 두면 $\max\{M, 0\} < x$이므로 $0 < x$이고 $M < x$입니다([[absolute-value|절댓값]]의 (10), 순서 성질 (5)의 (ii), (2)의 (ii), (1)의 (v)). 따라서 (1)에 의해 $S$는 위로 유계가 아닙니다.

$x \in S$이면 (K1)–(K4), (K8)의 (iii)에 의해 $f(x) - 2 = 2 x x^{-1} + x^{-1} - 2 = x^{-1}$입니다. 양수 $\varepsilon$에 대하여 $K = \varepsilon^{-1}$로 둡니다. 순서 성질 (6)의 (i)에 의해 $K$는 양수입니다. $x \in S$이고 $K < x$이면 $0 < \varepsilon^{-1} < x$이므로 순서 성질 (6)의 (ii)와 (K1), (K8)의 (iii)에 의해 $0 < x^{-1} < (\varepsilon^{-1})^{-1} = \varepsilon$이고, [[absolute-value|절댓값]]의 (1)에 의해 $|f(x) - 2| = x^{-1} < \varepsilon$입니다. 따라서 $\lim_{x \to \infty} f(x) = 2$입니다. $S$는 $0$이 하계이므로 아래로 유계이고, 그래서 $f$의 $-\infty$에서의 극한은 말하지 않습니다.
:::

:::counterexample[정수에서 0 이고 그 밖에서 1 인 함수]
$f(x) = 0$ ($x \in \mathbb{Z}$일 때), $f(x) = 1$ ($x \notin \mathbb{Z}$일 때)로 정한 $f : \mathbb{R} \to \mathbb{R}$를 봅니다. 자연수는 정수이므로 $n$번째 항이 $f(n)$인 수열은 모든 항이 $0$인 상수 수열이고 $0$으로 수렴합니다([[basic-limits]]의 (1)). 그러나 $f$는 $\infty$에서 수렴하지 않습니다.

실수 $L$을 아무것이나 잡고 (3)이 $\varepsilon = 2^{-1}$로 성립함을 보입니다. 실수 $K$를 잡으면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < n$인 자연수 $n$이 있습니다. [[order-properties-of-reals]]의 (8)에 의해 $n < n + 2^{-1} < n + 1$이고, 따라서 $K < n + 2^{-1}$입니다. $n + 2^{-1}$이 정수 $m$이라면 $n < m$이므로 [[prime-number]]의 (Z1)에 의해 $n + 1 \le m$이 되어 $m < n + 1$과 함께 성립할 수 없습니다. 그래서 $f(n) = 0$, $f(n + 2^{-1}) = 1$입니다. 만약 $|0 - L| < 2^{-1}$이고 $|1 - L| < 2^{-1}$이라면 [[triangle-inequality|삼각부등식]]의 (3)에 의해 $1 = |(1 - L) - (0 - L)| \le |1 - L| + |0 - L| < 1$이 되어 모순입니다. 따라서 $K$보다 큰 두 점 $n$, $n + 2^{-1}$ 가운데 하나에서 $|f(x) - L| \ge 2^{-1}$입니다. $K$와 $L$은 임의였으므로 $f$는 $\infty$에서 발산합니다. (7)의 (ii)의 거꾸로("자연수에서의 값의 수열이 수렴하면 함수도 수렴한다")는 성립하지 않습니다.
:::

## 확인 질문

:::check[음수 위의 역수 함수는 ∞ 에서나 −∞ 에서 수렴하는가?]
$S = \{x \in \mathbb{R} : x < 0\}$ 위에서 $r(x) = x^{-1}$로 정한 $r : S \to \mathbb{R}$를 봅니다. $0$이 $S$의 상계이므로 $S$는 위로 유계이고, $\infty$에서의 수렴은 말하지 않습니다. $-\infty$에서는 $0$으로 수렴합니다. $S$는 아래로 유계가 아닙니다(실수 $M$에 대하여 $x = \min\{M, 0\} - 1$은 $x < M$, $x < 0$입니다). 양수 $\varepsilon$에 대하여 $K = -\varepsilon^{-1}$로 두면, $x \in S$이고 $x < K$일 때 [[order-properties-of-reals]]의 (3)의 (iii)에 의해 $0 < \varepsilon^{-1} < -x$이고, 같은 (6)의 (ii)와 (K1), (K8)의 (iii)에 의해 $(-x)^{-1} < (\varepsilon^{-1})^{-1} = \varepsilon$입니다. [[absolute-value|절댓값]]의 (1), (9)에 의해 $|r(x)| = |x|^{-1} = (-x)^{-1} < \varepsilon$이므로 $\lim_{x \to -\infty} r(x) = 0$입니다.
:::

:::check[S = ℕ ∪ {x ∈ ℝ : x < 0} 위의 함수 f 가 ∞ 에서 L 로 수렴하는 것과 수열 (f(n)) 이 L 로 수렴하는 것은 같은가?]
같습니다. $\mathbb{N} \subseteq S$이고 $\mathbb{N}$은 위로 유계가 아니므로 $S$도 위로 유계가 아닙니다((1)). (6)의 (iii)을 $a = 0$으로 쓰면 $A = \{x \in S : 0 < x\}$는 $\mathbb{N}$과 같고(자연수는 양수이고 음수는 $0$보다 작습니다), $f$가 $\infty$에서 $L$로 수렴하는 것은 정확히 $f|_{\mathbb{N}}$이 그럴 때입니다. (7)의 (i)에 의해 이것은 정확히 $n$번째 항이 $f|_{\mathbb{N}}(n) = f(n)$인 수열이 $L$로 수렴할 때입니다. 음수에서의 값은 상관이 없습니다.
:::
