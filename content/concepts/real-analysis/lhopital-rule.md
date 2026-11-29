---
title: 로피탈의 법칙 (0/0 꼴)
title_en: L'Hôpital's Rule (0/0 Form)
aliases: [로피탈 정리, 로피탈의 정리, 0/0 꼴의 부정형, L'Hôpital's rule, L'Hospital's rule, l'Hôpital's rule]
kind: theorem
field: real-analysis
msc: ["26A24"]
level: undergrad
summary: "구간 위의 두 함수 f, g 가 한쪽 끝 쪽에서 미분가능하고 g′ 이 0 이 되지 않으며 그 끝에서 둘 다 0 으로 수렴하면, g 는 그쪽에서 0 이 되지 않고, 끝 가까이에서 f′/g′ 이 α 보다 크면 f/g 는 α 이상이며 β 보다 작으면 β 이하이다. 따라서 f′/g′ 이 L 로 수렴하면 f/g 도 L 로 수렴한다. 끝은 한 점의 왼쪽이나 오른쪽, ∞, −∞ 이고, 한 점에서의 극한도 같다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, archimedean-property, interval, upper-bound-and-supremum, real-valued-function, cluster-point, limit-of-a-function, limit-laws-for-functions, continuous-function, intermediate-value-theorem, derivative, differentiable-implies-continuous, derivative-rules, finite-sums-of-functions, one-sided-limit, limit-and-one-sided-limits, limit-at-infinity, limit-laws-at-infinity, cauchy-mean-value-theorem]
proof: full
sources:
  - ref: trench-real-analysis
    loc: "2.4절 L'Hospital's Rule, Theorem 2.4.1 (L'Hospital's Rule) 과 그 증명 (trench_real_analysis.tex:6838–6988), 증명 뒤 문단 (tex:6990–6995), Example 2.4.3 (tex:7033–7053), Example 2.4.5 와 그 앞 문단 (tex:7088–7116), 연습문제 Exercise 2.4.1 (tex:7317–7319), Exercise 2.4.4 (tex:7331–7332)와 답 부록의 2.4.4 (tex:39497); 2.3절 Differentiable Functions of One Variable 의 연습문제 Exercise 2.3.8 (tex:6581–6592); 2.1절 Functions and Limits 의 소절 Infinite Limits (tex:3488–3512)"
    checked: original
    note: "출처의 Theorem 2.4.1(tex:6838–6865)은 f, g 가 (a, b) 에서 미분가능하고 g′ 이 (a, b) 에서 0 이 되지 않으며, x → b− 에서 f, g 가 둘 다 0 으로 가거나(0/0) 둘 다 ±∞ 로 가고, f′/g′ 의 극한이 L(finite or ±∞)이면 f/g 의 극한도 L 이라는 것이다. 이 항목의 (1)은 그 가운데 0/0 이고 L 이 실수인 경우를, (a, b) 대신 구간 I 의 집합 I_{<c} 위에서 진술한 것이다. 출처의 증명(tex:6867–6929)은 ε 에서 x₀ 를 받아 x₀ < c < b 이면 |f′(c)/g′(c) − L| < ε 이 되게 하고, Theorem 2.3.10 을 [x₀, b) 의 두 점 x, t 에 써서 차의 비가 ε 안에 있다는 것을 얻은 뒤, x 를 고정하고 t → b− 로 보내 x₀ < x < b 에서 |f(x)/g(x) − L| ≤ ε 를 얻는다. 이 항목의 (1)의 (ii)는 그 마지막 부등식을 진술로 올리고 ε 의 꼴을 위아래 한쪽씩의 α, β 로 나눈 것이며, 증명은 출처와 같은 길이다(x, t 마다 그 사이의 점이 '있다'는 것만 cauchy-mean-value-theorem 의 (5)로 쓴다). 출처는 g 가 (a, b) 에서 영점을 많아야 하나 가지므로 [x₀, b) 에 영점이 없게 x₀ 를 고를 수 있다고 적는다(tex:6891–6894). 이 항목의 (1)의 (i)은 g 가 I_{<c} 전체에서 0 이 되지 않는다는 것이고, 그 증명(사잇값 정리로 같은 값을 두 번 갖게 하는 귀류)은 이 사이트가 썼다. 증명 뒤 문단(tex:6990–6995)은 정리와 증명이 b = ∞ 에서도 그대로이고 오른쪽 극한, −∞, 두 쪽 극한에서도 비슷한 정리가 성립한다며 'We will take these as given' 이라고 적는다. 이 항목의 (2)–(5)가 그 경우들이고 증명은 이 사이트가 썼다. 출처는 L = ±∞ 인 경우의 증명을 Exercise 2.4.1(tex:7317–7319)로 둔다. 이 사이트는 극한 기호를 ∞ 에 쓰지 않으므로 그 경우를 진술하지 않고, (1)의 (ii)의 α 쪽 문장이 f′/g′ 이 꼬리에서 α 보다 크면 f/g 도 α 이상이라는 것을 준다. ∞/∞ 꼴은 이 항목에 없다. 예시 '이중근을 가진 두 다항함수의 몫'에서 정리를 두 번 쓰는 것은 Example 2.4.3(tex:7033–7053, e^x/x² 에 두 번 쓴다)과 같은 발상이다. 반례 '물결 함수를 더한 분자'는 Example 2.4.5 와 그 앞 문단(tex:7088–7116)이 f/g 는 수렴하지만 f′/g′ 은 극한이 없는 예(분자에 x² sin(1/x) 를 쓴다)로 보이는 것과 같은 결론을 sin 없이 보인다. 반례 '$x + 1$과 $x$의 몫'은 연습문제 Exercise 2.4.4(tex:7331–7332, 0 의 오른쪽에서 (1 + cos x)/(e^x − 1) 의 극한)와 같은 발상이다: 분자가 0 으로 가지 않아 0/0 꼴이 아니고, 도함수의 비 −sin x/e^x 는 0 으로 가지만 답 부록(tex:39497)의 답은 ∞ 이다. 확인 질문 '$f(x) = x$, $g(x) = x^2$으로 정한 $\\{x \\in \\mathbb{R} : 0 < x\\}$ 위의 함수에서, $0$의 오른쪽에 대한 (2)의 (ii)는 몫 $f/g$에 대해 무엇을 알려 주는가?'에서 얻는 몫 x⁻¹ 은 2.1절 Functions and Limits 의 소절 Infinite Limits(tex:3488–3512)가 0 의 오른쪽에서 한없이 커지는 함수로 드는 1/x 와 같은 함수이다. Exercise 2.3.8 (a)(tex:6581–6592)는 f, g 가 x₀ 에서 미분가능하고 f(x₀) = g(x₀) = 0, g′(x₀) ≠ 0 이면 f/g 의 극한이 f′(x₀)/g′(x₀) 라는 것을 로피탈의 법칙 없이 보이라고 한다."
  - ref: lebl-basic-analysis
    loc: "4.1.3절 Exercises, Exercise 4.1.15 (p.161); 4.2.6절 Exercises, Exercise 4.2.9 (p.169)"
    checked: original
    note: "출처 Exercise 4.1.15(p.161)는 f, g : (a, b) → ℝ 가 미분가능하고 f′, g′ 이 연속이며, c ∈ (a, b) 에서 f(c) = g(c) = 0, (a, b) 의 모든 x 에서 g′(x) ≠ 0, x ≠ c 이면 g(x) ≠ 0 일 때 lim_{x→c} f(x)/g(x) = lim_{x→c} f′(x)/g′(x) 를 보이라는 'simple version of L’Hôpital’s rule' 이다. Exercise 4.2.9(p.169)는 f, g : (a, b) → ℝ 가 미분가능하고 c ∈ (a, b), f(c) = g(c) = 0, x ≠ c 이면 g′(x) ≠ 0 이고 f′(x)/g′(x) 의 극한이 있으면 f(x)/g(x) 의 극한도 같다는 것을 보이라고 하며, 먼저 x ≠ c 이면 g(x) ≠ 0 임을 보이라고 덧붙인다. 이 항목의 (5)가 그 내용을 (a, b) 대신 구간 I 에서, f(c) = g(c) = 0 과 c 에서의 미분가능 대신 'f, g 가 c 에서 0 으로 수렴한다' 로 진술한 것이고, (5)의 'A ⊆ Z'(A = I − {c})가 출처가 먼저 보이라고 한 것이다. 두 연습문제 모두 증명은 출처에 없으므로 이 항목의 증명은 위의 Trench 의 길을 따랐다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 코시의 평균값 정리의 두 점 꼴을 진술에 올려 로피탈의 법칙이 그것만 쓰게 했고, 아벨의 두 정리는 부분합으로 바꾸어 더하기와 메르텐스 정리로 증명했다"
added: 2026-11-29
---

:::statement
구간, "$A$에서 미분가능하다", 미분계수 $f'(u)$, 미분가능한 함수와 도함수는 [[derivative]]의 것이고, 실함수, 상수함수, 제한과 몫 $f/g$는 [[real-valued-function]]의 것이다. 집합 $A_{<c}$, $A_{>c}$, 한쪽에서 수렴한다는 것과 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이고, 위로 유계·아래로 유계는 [[upper-bound-and-supremum]]의 것이며, $\infty$와 $-\infty$에서 수렴한다는 것과 기호 $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이다. 집적점은 [[cluster-point]]의 것이고, 수렴과 기호 $\lim_{x \to c}$는 [[limit-of-a-function]]의 것이며, 연속은 [[continuous-function]]의 것이다.

$I$를 구간, $f : I \to \mathbb{R}$와 $g : I \to \mathbb{R}$를 $I$ 위의 실함수라 하고, $Z = \{x \in I : g(x) \ne 0\}$으로 두어 몫 $f/g : Z \to \mathbb{R}$를 생각한다. $A \subseteq I$이고 $f$와 $g$가 $A$에서 미분가능하며 $A$의 모든 점 $u$에서 $g'(u) \ne 0$일 때, $\psi_A(u) = f'(u)/g'(u)$로 정한 함수 $\psi_A : A \to \mathbb{R}$를 이 항목에서 $\psi_A$로 쓰고, 그 극한을 $\lim f'(x)/g'(x)$로도 쓴다.

1. (왼쪽 끝) $c$를 실수, $A = I_{<c}$라 하고 $c$가 $A$의 집적점이라 하자. 그러면 $A$는 구간이다. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이며, $f$와 $g$가 $c$에서 왼쪽에서 $0$으로 수렴한다고 하자.
   - (i) $A$의 모든 원소 $x$에서 $g(x) \ne 0$이다. 곧 $A \subseteq Z$이고 $Z_{<c} = A$이다.
   - (ii) (끝 가까이에서의 부등식) $r$, $\alpha$, $\beta$를 실수라 하자. $A_{>r}$의 모든 점 $u$에서 $\alpha < \psi_A(u)$이면 $A_{>r}$의 모든 원소 $x$에서 $\alpha \le f(x)/g(x)$이다. $A_{>r}$의 모든 점 $u$에서 $\psi_A(u) < \beta$이면 $A_{>r}$의 모든 원소 $x$에서 $f(x)/g(x) \le \beta$이다. 특히 실수 $L$과 양의 실수 $\varepsilon$에 대하여 $A_{>r}$의 모든 점 $u$에서 $|\psi_A(u) - L| < \varepsilon$이면 $A_{>r}$의 모든 원소 $x$에서 $|f(x)/g(x) - L| \le \varepsilon$이다.
   - (iii) (**로피탈의 법칙**, L'Hôpital's rule) $L$을 실수라 하자. $\psi_A$가 $c$에서 왼쪽에서 $L$로 수렴하면 $f/g$는 $c$에서 왼쪽에서 $L$로 수렴한다. 곧
     $$
     \lim_{x \to c^-} \frac{f(x)}{g(x)} = \lim_{x \to c^-} \frac{f'(x)}{g'(x)}
     $$
     이다.
2. (오른쪽 끝) $c$를 실수, $A = I_{>c}$라 하고 $c$가 $A$의 집적점이라 하자. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이며, $f$와 $g$가 $c$에서 오른쪽에서 $0$으로 수렴하면, (1)의 "$A$는 구간이다"와 (i)–(iii)에서 $Z_{<c}$를 $Z_{>c}$로, $A_{>r}$를 $A_{<r}$로, "왼쪽"을 "오른쪽"으로, $\lim_{x \to c^-}$를 $\lim_{x \to c^+}$로 바꾼 것이 성립한다.
3. ($\infty$) $I$가 위로 유계가 아니라 하고, $a$를 실수, $A = I_{>a}$라 하자. 그러면 $A$는 위로 유계가 아닌 구간이다. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이며, $f$와 $g$가 $\infty$에서 $0$으로 수렴한다고 하자.
   - (i) $A \subseteq Z$이다. 따라서 $Z$는 위로 유계가 아니다.
   - (ii) 실수 $r$, $\alpha$, $\beta$, $L$과 양의 실수 $\varepsilon$에 대하여, (1)의 (ii)의 세 문장이 이 $A$와 $A_{>r}$에 대하여 그대로 성립한다.
   - (iii) $L$을 실수라 하자. $\psi_A$가 $\infty$에서 $L$로 수렴하면 $f/g$는 $\infty$에서 $L$로 수렴한다. 곧 $\lim_{x \to \infty} f(x)/g(x) = \lim_{x \to \infty} f'(x)/g'(x)$이다.
4. ($-\infty$) $I$가 아래로 유계가 아니라 하고, $a$를 실수, $A = I_{<a}$라 하자. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이며, $f$와 $g$가 $-\infty$에서 $0$으로 수렴하면, (3)의 "$A$는 위로 유계가 아닌 구간이다"와 (i)–(iii)에서 "위로 유계"를 "아래로 유계"로, $A_{>r}$를 $A_{<r}$로, $\infty$를 $-\infty$로, $\lim_{x \to \infty}$를 $\lim_{x \to -\infty}$로 바꾼 것이 성립한다.
5. (한 점에서) $c \in I$, $A = I - \{c\}$라 하자. $f$와 $g$가 $A$에서 미분가능하고 $A$의 모든 점 $u$에서 $g'(u) \ne 0$이며, $f$와 $g$가 $c$에서 $0$으로 수렴한다고 하자. 그러면 $A \subseteq Z$이고, $c$는 $A$와 $Z$의 집적점이다. $L$이 실수이고 $\psi_A$가 $c$에서 $L$로 수렴하면 $f/g$는 $c$에서 $L$로 수렴한다. 곧 $\lim_{x \to c} f(x)/g(x) = \lim_{x \to c} f'(x)/g'(x)$이다. 특히 $f$와 $g$가 $c$에서 연속이고 $f(c) = g(c) = 0$이면 $f$와 $g$는 $c$에서 $0$으로 수렴한다.
:::

:::english
Intervals, "differentiable on $A$", the derivative $f'(u)$ at a point, differentiable functions and derivatives are as in the entry on derivatives; real-valued functions, constant functions, restrictions and quotients $f/g$ as in the entry on real-valued functions. The sets $A_{<c}$, $A_{>c}$, one-sided convergence and the symbols $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in the entry on one-sided limits; bounded above and bounded below as in the entry on upper bounds and suprema; convergence at $\infty$ and at $-\infty$ and the symbols $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$ as in the entry on limits at infinity. Cluster points are as in the entry on cluster points, convergence and the symbol $\lim_{x \to c}$ as in the entry on limits of functions, and continuity as in the entry on continuous functions.

Let $I$ be an interval and $f : I \to \mathbb{R}$, $g : I \to \mathbb{R}$ real-valued functions on $I$; put $Z = \{x \in I : g(x) \ne 0\}$ and consider the quotient $f/g : Z \to \mathbb{R}$. When $A \subseteq I$, $f$ and $g$ are differentiable on $A$, and $g'(u) \ne 0$ for every point $u$ of $A$, this entry writes $\psi_A : A \to \mathbb{R}$ for the function defined by $\psi_A(u) = f'(u)/g'(u)$, and also writes its limit as $\lim f'(x)/g'(x)$.

1. (Left end) Let $c$ be a real number and $A = I_{<c}$, and suppose $c$ is a cluster point of $A$. Then $A$ is an interval. Suppose $f$ and $g$ are differentiable on $A$, $g'(u) \ne 0$ for every point $u$ of $A$, and $f$ and $g$ converge to $0$ from the left at $c$.
   - (i) $g(x) \ne 0$ for every element $x$ of $A$. That is, $A \subseteq Z$ and $Z_{<c} = A$.
   - (ii) (Inequalities near the end) Let $r$, $\alpha$, $\beta$ be real numbers. If $\alpha < \psi_A(u)$ for every point $u$ of $A_{>r}$, then $\alpha \le f(x)/g(x)$ for every element $x$ of $A_{>r}$. If $\psi_A(u) < \beta$ for every point $u$ of $A_{>r}$, then $f(x)/g(x) \le \beta$ for every element $x$ of $A_{>r}$. In particular, for a real number $L$ and a positive real number $\varepsilon$, if $|\psi_A(u) - L| < \varepsilon$ for every point $u$ of $A_{>r}$, then $|f(x)/g(x) - L| \le \varepsilon$ for every element $x$ of $A_{>r}$.
   - (iii) (**L'Hôpital's rule**) Let $L$ be a real number. If $\psi_A$ converges to $L$ from the left at $c$, then $f/g$ converges to $L$ from the left at $c$. That is,
     $$
     \lim_{x \to c^-} \frac{f(x)}{g(x)} = \lim_{x \to c^-} \frac{f'(x)}{g'(x)}.
     $$
2. (Right end) Let $c$ be a real number and $A = I_{>c}$, and suppose $c$ is a cluster point of $A$. If $f$ and $g$ are differentiable on $A$, $g'(u) \ne 0$ for every point $u$ of $A$, and $f$ and $g$ converge to $0$ from the right at $c$, then the sentence "$A$ is an interval" and (i)–(iii) of (1) hold with $Z_{<c}$ replaced by $Z_{>c}$, $A_{>r}$ by $A_{<r}$, "left" by "right", and $\lim_{x \to c^-}$ by $\lim_{x \to c^+}$.
3. ($\infty$) Suppose $I$ is not bounded above, let $a$ be a real number and $A = I_{>a}$. Then $A$ is an interval that is not bounded above. Suppose $f$ and $g$ are differentiable on $A$, $g'(u) \ne 0$ for every point $u$ of $A$, and $f$ and $g$ converge to $0$ at $\infty$.
   - (i) $A \subseteq Z$. Hence $Z$ is not bounded above.
   - (ii) For real numbers $r$, $\alpha$, $\beta$, $L$ and a positive real number $\varepsilon$, the three sentences of (ii) of (1) hold verbatim for this $A$ and $A_{>r}$.
   - (iii) Let $L$ be a real number. If $\psi_A$ converges to $L$ at $\infty$, then $f/g$ converges to $L$ at $\infty$. That is, $\lim_{x \to \infty} f(x)/g(x) = \lim_{x \to \infty} f'(x)/g'(x)$.
4. ($-\infty$) Suppose $I$ is not bounded below, let $a$ be a real number and $A = I_{<a}$. If $f$ and $g$ are differentiable on $A$, $g'(u) \ne 0$ for every point $u$ of $A$, and $f$ and $g$ converge to $0$ at $-\infty$, then the sentence "$A$ is an interval that is not bounded above" and (i)–(iii) of (3) hold with "bounded above" replaced by "bounded below", $A_{>r}$ by $A_{<r}$, $\infty$ by $-\infty$, and $\lim_{x \to \infty}$ by $\lim_{x \to -\infty}$.
5. (At a point) Let $c \in I$ and $A = I - \{c\}$. Suppose $f$ and $g$ are differentiable on $A$, $g'(u) \ne 0$ for every point $u$ of $A$, and $f$ and $g$ converge to $0$ at $c$. Then $A \subseteq Z$, and $c$ is a cluster point of $A$ and of $Z$. If $L$ is a real number and $\psi_A$ converges to $L$ at $c$, then $f/g$ converges to $L$ at $c$; that is, $\lim_{x \to c} f(x)/g(x) = \lim_{x \to c} f'(x)/g'(x)$. In particular, if $f$ and $g$ are continuous at $c$ and $f(c) = g(c) = 0$, then $f$ and $g$ converge to $0$ at $c$.
:::

## 직관

$x$가 끝으로 갈 때 $f(x)$와 $g(x)$가 함께 $0$으로 가면, 몫 $f(x)/g(x)$는 분자와 분모가 모두 작아져 [[limit-laws-for-functions|극한의 사칙연산]]으로는 극한을 알 수 없습니다. 로피탈의 법칙은 이때 두 함수가 줄어드는 빠르기의 비 $f'/g'$이 극한을 가지면 몫도 같은 극한을 갖는다는 것입니다.

[[cauchy-mean-value-theorem|코시의 평균값 정리]]의 직관처럼, 시각 $t$에 평면의 점 $\bigl(g(t), f(t)\bigr)$에 있는 점을 생각해 봅시다. $t$가 끝으로 가면 이 점은 원점으로 다가갑니다. $f(x)/g(x)$는 원점에서 시각 $x$의 위치까지 그은 선분의 기울기이고, $f'(u)/g'(u)$는 시각 $u$에 점이 움직이는 방향의 기울기입니다. 코시의 평균값 정리에 의해 두 시각 $x$, $t$의 위치를 잇는 선분의 기울기는 그 사이의 어느 시각의 움직이는 방향의 기울기와 같습니다. 그래서 끝 가까이에서 움직이는 방향의 기울기가 모두 $L$에 가까우면 그런 선분의 기울기도 모두 $L$에 가깝고, $t$만 끝으로 보내면 시각 $t$의 위치가 원점으로 가므로 원점까지의 선분의 기울기도 $L$에 가깝습니다. 이것이 (1)의 (ii)이고, 극한으로 넘어가면서 "$\varepsilon$보다 작다"가 "$\varepsilon$ 이하"로 바뀝니다. 비유가 맞지 않는 곳은, 끝이 $\infty$일 때 "끝으로 간다"가 시각이 한없이 커진다는 뜻이라는 것과, $f$와 $g$가 끝에서 정의되어 있지 않아도 된다는 것입니다.

가정이 쓰이는 곳은 다음과 같습니다. $g'$이 $0$이 되지 않는다는 가정은 코시의 평균값 정리를 몫의 꼴로 쓰는 데(분모 $g(x) - g(t)$가 $0$이 아니고 차의 비가 한 점의 $f'/g'$와 같다는 것) 쓰이고, 거기서 나온 "$g$는 같은 값을 두 번 갖지 않는다"가 (i)의 귀류에도 쓰입니다. (1)–(4)의 증명에서 $f$가 $0$으로 수렴한다는 가정은 $t$를 끝으로 보내 두 시각을 잇는 선분을 원점까지의 선분으로 바꾸는 단계에만 쓰이고, $g$가 $0$으로 수렴한다는 가정은 그 단계와, $g$가 그쪽에서 $0$이 되지 않는다는 (i)에 쓰입니다. 분자가 $0$으로 가지 않으면 그 단계에서 결론이 깨질 수 있습니다(아래 반례 '$x + 1$과 $x$의 몫'). 거꾸로 $f/g$가 수렴해도 $f'/g'$은 수렴하지 않을 수 있습니다(아래 반례 '물결 함수를 더한 분자'). 그래서 (iii)은 $f'/g'$의 극한이 **있을 때** 쓰는 것이고, 극한이 없을 때도 (ii)는 몫의 범위를 알려 줄 수 있습니다(아래 첫째 확인 질문).

## 증명

:::idea
고정한 $x$와 끝 가까이의 $t$에 [[cauchy-mean-value-theorem|코시의 평균값 정리]]의 (5)를 쓰면 차의 비 $\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$가 둘 사이의 어떤 점의 $f'/g'$와 같다. $t$를 끝으로 보내면 $f(t)$, $g(t)$가 $0$으로 가므로 차의 비는 $f(x)/g(x)$로 가고, 부등식이 극한으로 넘어간다. 한 점에서의 극한은 두 한쪽 극한으로 나눈다.
:::

:::hint
$g(x_0) = 0$인 점이 있으면, 그보다 끝 쪽에 $|g(t_2)| < |g(t_1)|$인 두 점 $t_1$, $t_2$를 잡을 수 있습니다. $g(t_2)$가 $g(t_1)$과 부호가 같은지 다른지로 나누어 [[intermediate-value-theorem|사잇값 정리]]를 쓰면 $g$가 같은 값을 두 번 갖게 됩니다.
:::

:::hint
(1)의 (ii)에서는 $x \in A_{>r}$를 고정하고 $T = A_{>x}$ 위에서 $t$에서의 값이 $\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$인 함수의 왼쪽 극한을 봅니다. [[one-sided-limit|한쪽 극한]]의 (6)의 (iii)으로 $T$로 줄여도 $f$와 $g$의 왼쪽 극한이 그대로라는 것을 씁니다.
:::

:::proof
"순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호이고, (K…)는 [[real-number-arithmetic]]의 진술이다. 한쪽 극한의 진술은 왼쪽에 대하여 적힌 [[one-sided-limit]]의 (1)–(7)과, 그것을 오른쪽으로 바꾼 그 항목의 (8)을 쓴다.

**공통 사실.** (1)–(4)의 어느 경우에나 $A$가 구간이라는 것을 그 경우의 증명의 첫 단계에서 보인다. $A$가 구간이고 $f$, $g$가 $A$에서 미분가능하며 $A$의 모든 점에서 $g' \ne 0$이라 하자. 이때 다음이 성립한다.

- (가) $F = f|_A$, $G = g|_A$로 두면 [[derivative]]의 (2)에 의해 $F$와 $G$는 미분가능한 함수이고 $A$의 모든 점 $u$에서 $F'(u) = f'(u)$, $G'(u) = g'(u) \ne 0$이다. [[cauchy-mean-value-theorem|코시의 평균값 정리]]의 (5)를 구간 $A$ 위의 $F$, $G$에 쓰면 다음을 얻는다. (가1) $x \ne t$인 $A$의 원소 $x$, $t$에서 $g(x) \ne g(t)$이다. (가2) $x \ne t$인 $A$의 원소 $x$, $t$마다, $x$와 $t$ 가운데 작은 것보다 크고 큰 것보다 작은 $\xi \in A$가 있어
  $$
  \frac{f(x) - f(t)}{g(x) - g(t)} = \frac{f'(\xi)}{g'(\xi)} = \psi_A(\xi)
  $$
  이다. 또 (가3) [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (2)에 의해 $g$는 $A$에서 연속이다.
- (나) ($g$의 영점) $x_0$, $t_1$, $t_2$가 $A$의 원소이고 $x_0 < t_1 < t_2$이거나 $t_2 < t_1 < x_0$이라 하자. 그러면 $g(x_0) = 0$이면서 $|g(t_2)| < |g(t_1)|$일 수는 없다. 그렇다고 하자. (가1)에 의해 $g(t_1) \ne g(x_0) = 0$이고 $g(t_2) \ne 0$이다. $x_0$과 $t_1$을 양 끝으로 하는 닫힌구간을 $P$, $t_1$과 $t_2$를 양 끝으로 하는 닫힌구간을 $Q$라 하면 [[interval]]의 (4)에 의해 $P$, $Q \subseteq A$이고, (가3)에 의해 $g$는 $P$와 $Q$에서 연속이다. $t_1$은 $x_0$과 $t_2$ 사이에 있으므로 $t_2 \notin P$이고, $x_0$은 $t_1$과 $t_2$ 사이에 있지 않다. 순서 성질 (1)의 (iii)에 의해 $g(t_1)$과 $g(t_2)$는 각각 양수이거나 음수이다.
  - 둘 다 양수이면 [[absolute-value]]의 (1)에 의해 $0 < g(t_2) < g(t_1)$이고, 둘 다 음수이면 같은 (1)에 의해 $-g(t_2) < -g(t_1)$, 곧 $g(t_1) < g(t_2) < 0$이다. 어느 쪽이든 $g(t_2)$는 $g(x_0) = 0$과 $g(t_1)$ 사이에 있으므로, [[intermediate-value-theorem|사잇값 정리]]의 (3)으로 $S = I$와 $P$에 쓴 (1)에 의해 $g(s) = g(t_2)$인 $s$가 $x_0$과 $t_1$ 사이에 있다. $s \in P$이고 $t_2 \notin P$이므로 $s \ne t_2$이고, 이것은 (가1)과 어긋난다.
  - 하나는 양수이고 다른 하나는 음수이면 $0$이 $g(t_1)$과 $g(t_2)$ 사이에 있으므로, 사잇값 정리의 (3)으로 $Q$에 쓴 (1)에 의해 $g(s) = 0 = g(x_0)$인 $s$가 $t_1$과 $t_2$ 사이에 있다. $x_0$은 그 사이에 있지 않으므로 $s \ne x_0$이고, 이것도 (가1)과 어긋난다.
- (다) (끝 쪽의 집합) $r$, $\alpha$, $\beta$를 실수라 하고 $B$를 $A_{>r}$나 $A_{<r}$라 하자. $x \ne t$인 $B$의 원소 $x$, $t$에서 (가1)에 의해 $h(x, t) = \bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$가 정해진다. (가2)의 $\xi$는 $A$의 원소이고, $B = A_{>r}$이면 $\xi$가 $x$와 $t$ 가운데 작은 것보다 크므로 $r < \xi$, $B = A_{<r}$이면 큰 것보다 작으므로 $\xi < r$이어서 $\xi \in B$이다. 따라서 $B$의 모든 점 $u$에서 $\alpha < \psi_A(u)$이면 $x \ne t$인 $B$의 모든 $x$, $t$에서 $\alpha < h(x, t)$이고, $B$의 모든 점 $u$에서 $\psi_A(u) < \beta$이면 $h(x, t) < \beta$이다.

또 [[absolute-value]]의 (8)에 의해, 실수 $y$에 대하여 $|y - L| < \varepsilon$인 것은 $L - \varepsilon < y < L + \varepsilon$일 때이고 $|y - L| \le \varepsilon$인 것은 $L - \varepsilon \le y \le L + \varepsilon$일 때이다. 그래서 각 (ii)의 "특히"의 문장은 그 앞의 두 문장을 $\alpha = L - \varepsilon$, $\beta = L + \varepsilon$에 쓴 것이다. 아래에서는 앞의 두 문장만 보인다.

**1의 증명.** **$A$는 구간.** $c$가 $A = I_{<c}$의 집적점이므로 [[one-sided-limit]]의 (2)의 (i)을 $\delta = 1$에 쓰면 $c - 1 < y_1 < c$인 $y_1 \in I$가 있고, 다시 $\delta = c - y_1$에 쓰면 $y_1 < y_2 < c$인 $y_2 \in I$가 있다. $y_1 \ne y_2$이고 둘 다 $A$의 원소이다. $x$, $z \in A$이고 $x < y < z$이면 $I$가 구간이므로 $y \in I$이고, $y < z < c$이므로 $y \in A$이다. 따라서 $A$는 구간이다.

(i) **$g$는 $A$에서 $0$이 되지 않는다.** $g(x_0) = 0$인 $x_0 \in A$가 있다고 하자. 한쪽 극한의 (2)의 (i)을 $\delta = c - x_0$에 쓰면 $x_0 < t_1 < c$인 $t_1 \in I$가 있다. $t_1 \in A$이고 (가1)에 의해 $\eta = |g(t_1)|$은 양수이다([[absolute-value]]의 (2)). $g$가 $c$에서 왼쪽에서 $0$으로 수렴하므로 한쪽 극한의 (1)에 의해 양의 실수 $\delta'$이 있어 $t \in I$이고 $c - \delta' < t < c$인 모든 $t$에서 $|g(t)| < \eta$이다. $m = \max\{t_1, c - \delta'\}$으로 두면 [[absolute-value]]의 (10)에 의해 $m < c$이고, 한쪽 극한의 (2)의 (i)을 $\delta = c - m$에 쓰면 $m < t_2 < c$인 $t_2 \in I$가 있다. 그러면 $t_2 \in A$, $x_0 < t_1 < t_2$이고 $c - \delta' < t_2 < c$이므로 $|g(t_2)| < |g(t_1)|$이다. 이것은 (나)와 어긋난다. 따라서 $A \subseteq Z$이다. $Z \subseteq I$이므로 $Z_{<c} \subseteq I_{<c} = A$이고, $A$의 원소는 $Z$의 원소이면서 $c$보다 작으므로 $A \subseteq Z_{<c}$이다. 곧 $Z_{<c} = A$이다.

(ii) $x \in A_{>r}$를 잡고 $T = A_{>x} = \{t \in A : x < t\}$로 둔다. $x < c$이므로 $\delta_0 = c - x$는 양수이고, $t \in I$이고 $c - \delta_0 < t < c$인 $t$는 $A$의 원소이면서 $x < t$이므로 $T$의 원소이다. [[one-sided-limit]]의 (6)의 (iii)을 $S = I$와 $T$에 쓰면, $c$가 $I_{<c}$의 집적점이므로 $c$는 $T_{<c}$의 집적점이고, $f|_T$와 $g|_T$는 $c$에서 왼쪽에서 $0$으로 수렴한다. $T$의 원소는 모두 $c$보다 작으므로 $T_{<c} = T$이다.

$T$의 원소 $t$는 $x$와 다르므로 (가1)에 의해 $g(x) - g(t) \ne 0$이다. $T$ 위의 값이 $f(x)$, $g(x)$인 상수함수를 $k_1$, $k_2$로 두면, 한쪽 극한의 (5)의 (i)과 (ii)에 의해 $k_1 - f|_T$와 $k_2 - g|_T$는 $c$에서 왼쪽에서 각각 $f(x) - 0 = f(x)$와 $g(x)$로 수렴한다. (i)에 의해 $g(x) \ne 0$이고, $k_2 - g|_T$는 $T$의 모든 점에서 $0$이 아니므로 한쪽 극한의 (5)의 (iv)에 의해, $h_x(t) = h(x, t)$로 정한 함수 $h_x : T \to \mathbb{R}$는 $c$에서 왼쪽에서 $f(x)/g(x)$로 수렴한다.

$t \in T$이면 $r < x < t$이므로 $T \subseteq A_{>r}$이다. $A_{>r}$의 모든 점에서 $\alpha < \psi_A$이면 (다)를 $B = A_{>r}$에 써서 $T$의 모든 $t$에서 $\alpha < h(x, t)$이고, 따라서 "$\alpha \le h(x, t)$"는 $c$의 왼쪽 가까이에서 성립한다(아무 양수 $\delta_0$이나 된다). 한쪽 극한의 (5)의 (vi)에 의해 $\alpha \le f(x)/g(x)$이다. $A_{>r}$의 모든 점에서 $\psi_A < \beta$이면 (다)에 의해 $T$의 모든 $t$에서 $h(x, t) < \beta$이고, "$h(x, t) \le \beta$"가 $c$의 왼쪽 가까이에서 성립하므로 (5)의 (vi)의 마지막 문장에 의해 $f(x)/g(x) \le \beta$이다.

(iii) $\varepsilon$을 양의 실수라 하자. $\psi_A$의 정의역 $A$의 원소는 모두 $c$보다 작으므로 $A_{<c} = A$이고, $\psi_A$가 $c$에서 왼쪽에서 $L$로 수렴하므로 한쪽 극한의 (1)에 의해 양의 실수 $\delta$가 있어 $u \in A$이고 $c - \delta < u < c$인 모든 $u$에서 $|\psi_A(u) - L| < \varepsilon/2$이다. 그런 $u$의 집합은 $A_{>c-\delta}$이다. (ii)의 "특히"를 $r = c - \delta$와 $\varepsilon/2$에 쓰면 $A_{>c-\delta}$의 모든 $x$에서 $|f(x)/g(x) - L| \le \varepsilon/2 < \varepsilon$이다. (i)에 의해 $c$는 $Z_{<c} = A$의 집적점이고, $x \in Z$이고 $c - \delta < x < c$이면 $x \in Z_{<c} = A$이므로 $x \in A_{>c-\delta}$이다. 따라서 한쪽 극한의 (1)에 의해 $f/g : Z \to \mathbb{R}$는 $c$에서 왼쪽에서 $L$로 수렴한다.

**2의 증명.** 부등식의 방향이 바뀌는 곳을 모두 적는다. 한쪽 극한의 진술은 (8)로 바꾼 것을 쓴다.

**$A$는 구간.** (8)로 바꾼 (2)의 (i)에 의해 $c < y_1 < c + 1$, $c < y_2 < y_1$인 $y_1$, $y_2 \in I$가 있고, $x$, $z \in A$, $x < y < z$이면 $y \in I$이고 $c < x < y$이므로 $y \in A$이다. 따라서 $A$는 구간이다. (i) $g(x_0) = 0$인 $x_0 \in A$가 있다고 하자. $\delta = x_0 - c$에 쓰면 $c < t_1 < x_0$인 $t_1 \in I$가 있고, $\eta = |g(t_1)| > 0$이다. 양의 실수 $\delta'$이 있어 $t \in I$, $c < t < c + \delta'$이면 $|g(t)| < \eta$이다. $m = \min\{t_1, c + \delta'\}$로 두면 $c < m$이고, $\delta = m - c$에 쓰면 $c < t_2 < m$인 $t_2 \in I$가 있다. 그러면 $t_2 < t_1 < x_0$이고 $|g(t_2)| < |g(t_1)|$이어서 (나)와 어긋난다. 따라서 $A \subseteq Z$이고, 1의 증명과 같은 포함 관계로 $Z_{>c} = A$이다.

(ii) $x \in A_{<r}$를 잡고 $T = A_{<x} = \{t \in A : t < x\}$로 둔다. $\delta_0 = x - c$로 두면 $t \in I$이고 $c < t < c + \delta_0$인 $t$는 $T$의 원소이므로, (8)로 바꾼 (6)의 (iii)에 의해 $c$는 $T_{>c} = T$의 집적점이고 $f|_T$, $g|_T$는 $c$에서 오른쪽에서 $0$으로 수렴한다. $T$의 원소는 $x$와 다르므로 $h_x(t) = h(x, t)$로 정한 $h_x : T \to \mathbb{R}$가 정해지고, (8)로 바꾼 (5)의 (i), (ii), (iv)를 1의 증명의 $k_1 - f|_T$, $k_2 - g|_T$에 쓰면 $c$에서 오른쪽에서 $f(x)/g(x)$로 수렴한다. $t \in T$이면 $t < x < r$이므로 $T \subseteq A_{<r}$이고, (다)를 $B = A_{<r}$에 쓰면 $\alpha < h(x, t)$ 또는 $h(x, t) < \beta$가 $T$의 모든 $t$에서 성립한다. (8)로 바꾼 (5)의 (vi)에 의해 $\alpha \le f(x)/g(x)$ 또는 $f(x)/g(x) \le \beta$이다.

(iii) 양의 실수 $\varepsilon$마다 양의 실수 $\delta$가 있어 $u \in A$이고 $c < u < c + \delta$인 모든 $u$에서 $|\psi_A(u) - L| < \varepsilon/2$이다. 그런 $u$의 집합은 $A_{<c+\delta}$이고, (ii)에 의해 그 모든 $x$에서 $|f(x)/g(x) - L| \le \varepsilon/2 < \varepsilon$이다. $x \in Z$이고 $c < x < c + \delta$이면 $x \in Z_{>c} = A$이므로 $x \in A_{<c+\delta}$이고, (8)로 바꾼 (1)에 의해 $f/g$는 $c$에서 오른쪽에서 $L$로 수렴한다.

**3의 증명.** **$A$는 위로 유계가 아닌 구간.** [[limit-at-infinity]]의 (6)의 (iii)을 $S = I$에 쓰면 $A = I_{>a}$는 위로 유계가 아니다. 같은 항목의 (1)을 $A$에 쓰면 $a < y_1$인 $y_1 \in A$가 있고, 다시 쓰면 $y_1 < y_2$인 $y_2 \in A$가 있다. $x$, $z \in A$, $x < y < z$이면 $y \in I$이고 $a < x < y$이므로 $y \in A$이다. 따라서 $A$는 구간이다. (i) $g(x_0) = 0$인 $x_0 \in A$가 있다고 하자. [[limit-at-infinity]]의 (1)에 의해 $x_0 < t_1$인 $t_1 \in A$가 있고 $\eta = |g(t_1)| > 0$이다. $g$가 $\infty$에서 $0$으로 수렴하므로 실수 $K$가 있어 $t \in I$, $K < t$인 모든 $t$에서 $|g(t)| < \eta$이다. 다시 (1)에 의해 $\max\{t_1, K\} < t_2$인 $t_2 \in A$가 있다. 그러면 $x_0 < t_1 < t_2$이고 $|g(t_2)| < |g(t_1)|$이어서 (나)와 어긋난다. 따라서 $A \subseteq Z$이다. 모든 실수 $M$에 대하여 $M < x$인 $x \in A \subseteq Z$가 있으므로 같은 항목의 (1)에 의해 $Z$는 위로 유계가 아니다.

(ii) $x \in A_{>r}$를 잡고 $T = A_{>x}$로 둔다. [[limit-at-infinity]]의 (6)의 (iii)을 $S = A$에 쓰면 $T$는 위로 유계가 아니고, 같은 항목의 (6)의 (ii)에 의해 $f|_T$와 $g|_T$는 $\infty$에서 $0$으로 수렴한다. 같은 항목의 (5)에 의해 $T$ 위의 값이 $f(x)$, $g(x)$인 상수함수 $k_1$, $k_2$는 $\infty$에서 각각 $f(x)$, $g(x)$로 수렴하고, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)의 (i)에 의해 $k_1 - f|_T$와 $k_2 - g|_T$는 $\infty$에서 $f(x)$와 $g(x) \ne 0$으로 수렴한다. $k_2 - g|_T$는 $T$의 모든 점에서 $0$이 아니므로(가1) 같은 항목의 (2)의 (iii)에 의해 $h_x(t) = h(x, t)$로 정한 $h_x : T \to \mathbb{R}$는 $\infty$에서 $f(x)/g(x)$로 수렴한다. $T \subseteq A_{>r}$이므로 (다)에 의해 $T$의 모든 $t$에서 $\alpha < h(x, t)$(또는 $h(x, t) < \beta$)이고, [[limit-at-infinity]]의 (2)의 (v)에 의해 "$\alpha \le h(x, t)$"(또는 "$h(x, t) \le \beta$")는 충분히 큰 $t$에서 성립한다. [[limit-laws-at-infinity]]의 (3)의 (ii)에 의해 $\alpha \le f(x)/g(x)$(또는 $f(x)/g(x) \le \beta$)이다.

(iii) 양의 실수 $\varepsilon$마다, $\psi_A$가 $\infty$에서 $L$로 수렴하므로 실수 $K$가 있어 $u \in A$, $K < u$인 모든 $u$에서 $|\psi_A(u) - L| < \varepsilon/2$이다. 그런 $u$의 집합은 $A_{>K}$이고 (ii)에 의해 그 모든 $x$에서 $|f(x)/g(x) - L| \le \varepsilon/2 < \varepsilon$이다. $K' = \max\{a, K\}$로 두자. $x \in Z$이고 $K' < x$이면 [[absolute-value]]의 (10)에 의해 $a < x$이고 $K < x$이므로 $x \in A_{>K}$이다. (i)에 의해 $Z$는 위로 유계가 아니므로, 정의에 의해 $f/g$는 $\infty$에서 $L$로 수렴한다.

**4의 증명.** 부등식의 방향이 바뀌는 곳을 모두 적는다. [[limit-at-infinity]]의 (9)의 (iv)에 의해 $A = I_{<a}$는 아래로 유계가 아니고, 같은 항목의 (9)의 (i)에 의해 $y_1 < a$, $y_2 < y_1$인 $y_1$, $y_2 \in A$가 있으며, $x$, $z \in A$, $x < y < z$이면 $y \in I$이고 $y < z < a$이므로 $y \in A$이다. 따라서 $A$는 아래로 유계가 아닌 구간이다. (i) $g(x_0) = 0$인 $x_0 \in A$가 있다면, (9)의 (i)에 의해 $t_1 < x_0$인 $t_1 \in A$가 있고, $g$가 $-\infty$에서 $0$으로 수렴하므로 실수 $K$가 있어 $t \in I$, $t < K$이면 $|g(t)| < |g(t_1)|$이며, $t_2 < \min\{t_1, K\}$인 $t_2 \in A$가 있다. 그러면 $t_2 < t_1 < x_0$이고 $|g(t_2)| < |g(t_1)|$이어서 (나)와 어긋난다. 따라서 $A \subseteq Z$이고, $A$의 원소로 $Z$가 아래로 유계가 아님을 (9)의 (i)로 본다.

(ii) $x \in A_{<r}$를 잡고 $T = A_{<x}$로 두면 (9)의 (iv)에 의해 $T$는 아래로 유계가 아니고 $f|_T$, $g|_T$는 $-\infty$에서 $0$으로 수렴한다. $T$ 위의 상수함수는 정의에 의해 $-\infty$에서 그 값으로 수렴한다(모든 $x$에서 차가 $0$이다). [[limit-laws-at-infinity]]의 (5)의 (iii)으로 바꾼 (2)의 (i), (iii)에 의해 $h_x(t) = h(x, t)$로 정한 $h_x : T \to \mathbb{R}$는 $-\infty$에서 $f(x)/g(x)$로 수렴한다. $T \subseteq A_{<r}$이므로 (다)를 $B = A_{<r}$에 써서 $T$의 모든 $t$에서 $\alpha < h(x, t)$(또는 $h(x, t) < \beta$)이고, 이것은 충분히 작은 $t$에서 성립하는 것이기도 하다(아무 실수 $K$나 된다). (5)의 (iii)으로 바꾼 (3)의 (ii)에 의해 $\alpha \le f(x)/g(x)$(또는 $f(x)/g(x) \le \beta$)이다.

(iii) 양의 실수 $\varepsilon$마다 실수 $K$가 있어 $u \in A$, $u < K$인 모든 $u$에서 $|\psi_A(u) - L| < \varepsilon/2$이고, (ii)에 의해 $A_{<K}$의 모든 $x$에서 $|f(x)/g(x) - L| \le \varepsilon/2 < \varepsilon$이다. $K' = \min\{a, K\}$로 두면 [[absolute-value]]의 (10)에 의해 $x \in Z$, $x < K'$인 $x$는 $x < a$이고 $x < K$이어서 $A_{<K}$의 원소이므로, 정의에 의해 $f/g$는 $-\infty$에서 $L$로 수렴한다.

**5의 증명.** [[cluster-point]]의 (6)에 의해 $c$는 $I$의 집적점이고, 같은 항목의 (3)에 의해 $A = I - \{c\}$의 집적점이다. $Z \supseteq A$를 보이면 같은 항목의 (4)에 의해 $c$는 $Z$의 집적점이다. $A_{<c} = I_{<c}$, $A_{>c} = I_{>c}$이다.

- **왼쪽.** $c$가 $I_{<c}$의 집적점이라 하자. [[limit-and-one-sided-limits|극한과 두 한쪽 극한]]의 (2)에 의해 $f$와 $g$는 $c$에서 왼쪽에서 $0$으로 수렴한다. $f$, $g$는 $I_{<c} \subseteq A$에서 미분가능하고 그 점들에서 $g' \ne 0$이므로 (1)의 가정이 성립하고, (1)의 (i)에 의해 $I_{<c} \subseteq Z$이다. $\psi_A$가 $c$에서 $L$로 수렴하면, 극한과 두 한쪽 극한의 (2)를 $\psi_A : A \to \mathbb{R}$에 쓰면 $\psi_A$는 $c$에서 왼쪽에서 $L$로 수렴한다. 곧 $\psi_A|_{I_{<c}}$가 $c$에서 $L$로 수렴하고, 이 함수는 $\psi_{I_{<c}}$와 같다. $I_{<c}$의 원소는 모두 $c$보다 작으므로 [[one-sided-limit]]의 (6)의 (iv)에 의해 $\psi_{I_{<c}}$는 $c$에서 왼쪽에서 $L$로 수렴하고, (1)의 (iii)에 의해 $f/g$는 $c$에서 왼쪽에서 $L$로 수렴한다.
- **오른쪽.** $c$가 $I_{>c}$의 집적점이라 하자. 극한과 두 한쪽 극한의 (2)에 의해 $f$와 $g$는 $c$에서 오른쪽에서 $0$으로 수렴하고, $f$, $g$는 $I_{>c} \subseteq A$에서 미분가능하며 그 점들에서 $g' \ne 0$이므로 이 항목의 (2)의 가정이 성립하여 $I_{>c} \subseteq Z$이다. $\psi_A$가 $c$에서 $L$로 수렴하면 극한과 두 한쪽 극한의 (2)에 의해 $\psi_A$는 $c$에서 오른쪽에서 $L$로 수렴하고, 곧 $\psi_A|_{I_{>c}} = \psi_{I_{>c}}$가 $c$에서 $L$로 수렴한다. $I_{>c}$의 원소는 모두 $c$보다 크므로 [[one-sided-limit]]의 (8)로 바꾼 (6)의 (iv)에 의해 $\psi_{I_{>c}}$는 $c$에서 오른쪽에서 $L$로 수렴하고, 이 항목의 (2)(오른쪽으로 바꾼 (1)의 (iii))에 의해 $f/g$는 $c$에서 오른쪽에서 $L$로 수렴한다.

$A \subseteq Z$: $x \in A$이면 순서 성질 (1)의 (iii)에 의해 $x < c$이거나 $c < x$이다. $x < c$이면 $x$는 $c$보다 작은 $I$의 원소이므로 [[one-sided-limit]]의 (2)의 (iii)에 의해 $c$는 $I_{<c}$의 집적점이고, 위의 왼쪽에 의해 $x \in I_{<c} \subseteq Z$이다. $c < x$이면 (8)로 바꾼 같은 (2)의 (iii)과 위의 오른쪽에 의해 $x \in Z$이다.

이제 $\psi_A$가 $c$에서 $L$로 수렴한다고 하자. $A \subseteq Z \subseteq I$이므로 $Z_{<c} = I_{<c}$, $Z_{>c} = I_{>c}$이다. 극한과 두 한쪽 극한의 (1)에 의해 $c$는 $Z_{<c}$나 $Z_{>c}$의 집적점이다. 둘 다의 집적점이면 위의 두 경우에 의해 $f/g$는 $c$에서 왼쪽과 오른쪽에서 $L$로 수렴하고, 같은 항목의 (3)에 의해 $c$에서 $L$로 수렴한다. 한쪽만의 집적점이면 그쪽에서 $L$로 수렴하고, 같은 항목의 (4)에 의해 $c$에서 $L$로 수렴한다.

마지막 문장: $c$는 $I$의 집적점이므로 [[continuous-function]]의 (3)에 의해 $f$가 $c$에서 연속인 것은 $f$가 $c$에서 $f(c) = 0$으로 수렴하는 것이고, $g$도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[이중근을 가진 두 다항함수의 몫]
$I = \{x \in \mathbb{R} : 0 < x\}$([[interval]]의 (2)에 의해 구간)와 $f(x) = x^3 - 3x + 2$, $g(x) = x^4 - 4x + 3$으로 정한 $f$, $g : I \to \mathbb{R}$에서 $x$가 $1$로 갈 때의 $f(x)/g(x)$를 봅니다. $f(1) = 1 - 3 + 2 = 0$, $g(1) = 1 - 4 + 3 = 0$입니다.

[[finite-sums-of-functions|함수의 유한 합]]의 (7)의 (i), (iii)을 $a = 0$에 쓰면, $f$와 $g$는 연속미분가능하고 $f'(x) = 3x^2 - 3$, $g'(x) = 4x^3 - 4$이며, $f'$과 $g'$도 같은 꼴이어서 미분가능한 함수이고 $(f')'(x) = 6x$, $(g')'(x) = 12x^2$입니다. $f'(1) = g'(1) = 0$이므로 $f'/g'$도 $1$에서 $0/0$의 꼴입니다. 그래서 (5)를 두 번 씁니다.

- **첫째.** $f'$과 $g'$을 (5)의 $f$, $g$ 자리에 놓습니다. $u \in I$이면 $0 < u$이므로 $(g')'(u) = 12u^2 \ne 0$이고, $f'$과 $g'$은 연속이며 $1$에서 값이 $0$이므로 (5)의 마지막 문장에 의해 $1$에서 $0$으로 수렴합니다. $x \in I - \{1\}$에서 $(f')'(x)/(g')'(x) = 6x/(12x^2) = (2x)^{-1}$입니다. $x$에서의 값이 $6x$, $12x^2$인 $I$ 위의 함수는 연속이므로 [[continuous-function]]의 (3)과 [[cluster-point]]의 (6)에 의해 $1$에서 $6$, $12$로 수렴하고, [[limit-laws-for-functions|함수의 극한의 사칙연산]]의 (8)과 [[limit-of-a-function]]의 (6)에 의해 $(2x)^{-1}$은 $I - \{1\}$ 위에서 $1$에서 $6/12 = 1/2$로 수렴합니다. (5)에 의해 $I - \{1\}$의 모든 $x$에서 $g'(x) \ne 0$이고, $f'/g'$은 $1$에서 $1/2$로 수렴합니다.
- **둘째.** 이제 $f$와 $g$는 $I - \{1\}$에서 미분가능하고 그 점들에서 $g' \ne 0$이며, $1$에서 연속이고 값이 $0$이므로 $1$에서 $0$으로 수렴합니다. $\psi_{I - \{1\}}$은 $f'/g'$의 $I - \{1\}$로의 제한이므로 [[limit-of-a-function]]의 (7)에 의해 $1$에서 $1/2$로 수렴하고, (5)에 의해
  $$
  \lim_{x \to 1} \frac{x^3 - 3x + 2}{x^4 - 4x + 3} = \frac{1}{2}
  $$
  입니다.

검산: 전개하면 $x^3 - 3x + 2 = (x - 1)^2(x + 2)$이고 $x^4 - 4x + 3 = (x - 1)^2(x^2 + 2x + 3)$이므로 $x \ne 1$에서 몫은 $(x + 2)/(x^2 + 2x + 3)$이고, $x = 1$을 넣으면 $3/6 = 1/2$입니다.
:::

:::counterexample[$x + 1$과 $x$의 몫]
$I = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $f(x) = x + 1$, $g(x) = x$로 두고 $c = 0$의 오른쪽을 봅니다. $0$은 $I_{>0} = I$의 집적점이고([[one-sided-limit]]의 (8)로 바꾼 (2)의 (ii)), [[derivative]]의 (1)에 의해 $f'(u) = g'(u) = 1$이어서 $\psi_I$는 값이 $1$인 상수함수이고 $0$에서 오른쪽에서 $1$로 수렴합니다. 한쪽 극한의 (8)로 바꾼 (5)의 (i), (ii)에 의해 $g = i_I$는 $0$에서 오른쪽에서 $0$으로 수렴하지만, $f$는 $0 + 1 = 1$로 수렴하므로 (2)의 가정 가운데 "$f$가 $0$으로 수렴한다"만 깨졌습니다.

이때 $f(x)/g(x) = 1 + x^{-1}$은 $0$에서 오른쪽에서 수렴하지 않습니다. 실수 $L$로 수렴한다면 한쪽 극한의 (8)로 바꾼 (5)의 (iii)에 의해 양수 $\delta_0$이 있어 $0 < x < \delta_0$인 모든 $x$에서 $|1 + x^{-1}| < |L| + 1$입니다. 그러나 $x = 2^{-1}\min\{\delta_0, (|L| + 1)^{-1}\}$이면 $0 < x < \delta_0$이고 $x < (|L| + 1)^{-1}$이어서 $|L| + 1 < x^{-1} < 1 + x^{-1} = |1 + x^{-1}|$입니다.

깨지는 곳은 증명의 극한 단계입니다. $x \ne t$이면 차의 비 $\bigl(f(x) - f(t)\bigr)/\bigl(g(x) - g(t)\bigr)$는 늘 $1$이고, $t$를 $0$으로 보내도 $1$이며, 이것은 $f(x)/g(x)$가 아니라 $\bigl(f(x) - 1\bigr)/g(x)$입니다.
:::

:::counterexample[물결 함수를 더한 분자]
**물결 함수.** 실수 $x$마다 [[archimedean-property|아르키메데스 성질]]의 (4)에 의해 $n \le x < n + 1$인 정수 $n$이 정확히 하나 있습니다. 이 $n$으로 $s = x - n$이라 하고 $w(x) = s^2(1 - s)^2$으로 정한 $w : \mathbb{R} \to \mathbb{R}$를 생각합니다. $0 \le s < 1$이고 $s(1 - s) = 4^{-1} - (s - 2^{-1})^2$이므로 $0 \le s(1 - s) \le 4^{-1}$, 따라서 $0 \le w(x) \le 16^{-1}$입니다.

- **정수가 아닌 점.** $n < x_0 < n + 1$이면 $\delta = \min\{x_0 - n, n + 1 - x_0\}$에 대하여 $|x - x_0| < \delta$인 $x$는 $(n, n + 1)$에 들고, 그런 $x$에서 $w(x) = q_n(x)$입니다. 여기서 $q_n(x) = (x - n)^2 - 2(x - n)^3 + (x - n)^4$이고, [[finite-sums-of-functions]]의 (7)의 (i)에 의해 $q_n$은 미분가능하며 $q_n'(x) = 2s - 6s^2 + 4s^3 = 2s(1 - s)(1 - 2s)$입니다. 두 함수의 $x_0$에서의 차분몫이 $x_0$ 가까이에서 같으므로 [[limit-of-a-function]]의 (5)에 의해 $w'(x_0) = q_n'(x_0)$입니다.
- **정수 $n$에서.** $n \le x < n + 1$이면 $0 < 1 - s \le 1$이므로 $w(x) \le (x - n)^2$이고, $n - 1 \le x < n$이면 정수가 $n - 1$이어서 $w(x) = (x - n + 1)^2(n - x)^2 \le (n - x)^2$입니다. 그래서 $0 < |x - n| < 1$이면 $w$의 $n$에서의 차분몫은 절댓값이 $|x - n|$ 이하이고, 양수 $\varepsilon$에 $\delta = \min\{\varepsilon, 1\}$을 잡으면 그 절댓값이 $\varepsilon$보다 작습니다. 따라서 $w'(n) = 0$입니다.

곧 $w$는 미분가능하고 모든 $x$에서 $w'(x) = 2s(1 - s)(1 - 2s)$입니다($s = 0$이면 $0$). 특히 자연수 $n$에서 $w'(n + 4^{-1}) = 2 \cdot 4^{-1} \cdot 3 \cdot 4^{-1} \cdot 2^{-1} = 3/16$이고 $w'(n + 3 \cdot 4^{-1}) = -3/16$입니다.

**몫.** $I = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $v(x) = x^{-1}$, $f = v + (w|_I)\,v\,v$, $g = v$로 둡니다. [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5)에 의해 $v'(x) = -x^{-2}$이고, 같은 항목의 (2), (4)와 [[derivative]]의 (2)에 의해
$$
\begin{aligned}
f'(x) &= -x^{-2} + w'(x)\,x^{-2} \\
&\qquad - 2w(x)\,x^{-3}, \\
g'(x) &= -x^{-2} \ne 0
\end{aligned}
$$
이므로 $\psi_I(x) = 1 - w'(x) + 2w(x)\,x^{-1}$입니다. [[limit-laws-at-infinity]]의 (4)에 의해 $v$는 $\infty$에서 $0$으로 수렴하고, $0 \le w(x)\,x^{-1} \le 16^{-1}x^{-1}$이므로 [[limit-at-infinity]]의 (5)(값이 $0$인 상수함수)와 [[limit-laws-at-infinity]]의 (2)의 (i), (3)의 (iii)에 의해 $w\,v$도 $\infty$에서 $0$으로 수렴합니다. 따라서 $f = v + (w\,v)\,v$와 $g$는 $\infty$에서 $0$으로 수렴하고, (3)의 가정이 $a = 0$, $A = I$로 성립합니다. 몫은 $f(x)/g(x) = 1 + w(x)\,x^{-1}$이고 $\infty$에서 $1$로 수렴합니다.

그러나 $\psi_I$는 $\infty$에서 수렴하지 않습니다. 실수 $L$로 수렴한다면 $w'|_I = 1 + 2\,w\,v - \psi_I$는 [[limit-laws-at-infinity]]의 (2)의 (i)에 의해 $\infty$에서 $M = 1 - L$로 수렴하고, $\varepsilon = 3/16$에 실수 $K$가 있어 $K < x$인 $x \in I$에서 $|w'(x) - M| < 3/16$입니다. 아르키메데스 성질의 (1)로 $K < n$인 자연수 $n$을 잡으면 [[triangle-inequality|삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
\tfrac{6}{16} &= \bigl|w'(n + \tfrac14) - w'(n + \tfrac34)\bigr| \\
&\le \bigl|w'(n + \tfrac14) - M\bigr| \\
&\qquad + \bigl|M - w'(n + \tfrac34)\bigr| \\
&< \tfrac{6}{16}
\end{aligned}
$$
이 되어 모순입니다. 그래서 (iii)의 역, 곧 "$f/g$가 수렴하면 $f'/g'$도 수렴한다"는 성립하지 않습니다.
:::

## 역사와 맥락

Trench 는 이 정리를 L'Hospital's Rule 이라 부르고, Lebl 은 연습문제에서 L’Hôpital’s rule 이라 부릅니다.

## 확인 질문

:::check[$f(x) = x$, $g(x) = x^2$으로 정한 $\{x \in \mathbb{R} : 0 < x\}$ 위의 함수에서, $0$의 오른쪽에 대한 (2)의 (ii)는 몫 $f/g$에 대해 무엇을 알려 주는가?]
$I = A = \{x \in \mathbb{R} : 0 < x\}$이고, $f$와 $g$는 $0$에서 오른쪽에서 $0$으로 수렴하며([[one-sided-limit]]의 (8)로 바꾼 (5)의 (i), (ii)), $g'(u) = 2u \ne 0$, $\psi_A(u) = 1/(2u)$입니다. $\psi_A$는 $0$에서 오른쪽에서 수렴하지 않으므로(그 가까이에서 유계가 아닙니다) (iii)은 쓸 수 없습니다. 그러나 양수 $M$에 $r = (2M)^{-1}$로 두면 $0 < u < r$에서 $2u < M^{-1}$이므로 $M < \psi_A(u)$이고, (2)의 (ii)에 의해 $A_{<r}$의 모든 $x$에서 $M \le f(x)/g(x)$입니다. 몫이 실수 $L$로 수렴한다면 한쪽 극한의 (8)로 바꾼 (5)의 (iii)에 의해 "$|f(x)/g(x)| < |L| + 1$"이 $0$의 오른쪽 가까이에서 성립하는데, $M = |L| + 1$에 위 문장을 쓰면 "$|L| + 1 \le f(x)/g(x)$"가 $A_{<r}$, 곧 $0$의 오른쪽 가까이에서 성립하므로, 한쪽 극한의 (8)로 바꾼 (4)에 의해 두 부등식이 함께 참인 $x$가 있어 어긋납니다. 그래서 몫은 수렴하지 않습니다. 실제로 $f(x)/g(x) = x^{-1}$입니다.
:::

:::check[$f(x) = x$, $g(x) = x^2 - x$로 정한 $\mathbb{R}$ 위의 함수에 $c = 0$에서 (5)를 쓰려면 어떻게 하는가?]
$I = \mathbb{R}$이면 $g'(1/2) = 2 \cdot 2^{-1} - 1 = 0$이어서 "$\mathbb{R} - \{0\}$의 모든 점에서 $g' \ne 0$"이 깨집니다. 그래서 구간 $I' = \{x \in \mathbb{R} : x < 2^{-1}\}$([[interval]]의 (2))로 제한합니다. $0 \in I'$이고, [[derivative]]의 (2)와 [[finite-sums-of-functions]]의 (7)에 의해 $f|_{I'}$, $g|_{I'}$은 미분가능한 함수이며 도함수의 값은 $1$과 $2x - 1$입니다. $x < 2^{-1}$이면 $2x - 1 < 0$이므로 $g' \ne 0$입니다. $f(0) = g(0) = 0$이고 두 함수는 연속이므로 (5)의 마지막 문장이 쓰이고, $x$에서의 값이 $2x - 1$인 $I'$ 위의 함수는 연속이어서([[finite-sums-of-functions]]의 (7)의 (i), (iii)) $0$에서 $-1$로 수렴하므로([[continuous-function]]의 (3)), $\psi(x) = (2x - 1)^{-1}$은 [[limit-laws-for-functions]]의 (8)과 [[limit-of-a-function]]의 (6)에 의해 $I' - \{0\}$ 위에서 $0$에서 $(-1)^{-1} = -1$로 수렴합니다. (5)에 의해 $I' - \{0\}$에서 $g(x) \ne 0$이고 몫은 $0$에서 $-1$로 수렴합니다. 실제로 $x \ne 0$, $x \ne 1$이면 $f(x)/g(x) = (x - 1)^{-1}$입니다.
:::
