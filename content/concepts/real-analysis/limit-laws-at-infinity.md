---
title: 무한대에서의 극한의 성질
title_en: Properties of Limits at Infinity
aliases: [무한대에서의 극한의 사칙연산, 역수 변환, limit laws at infinity, substitution t = 1/x]
kind: theorem
field: real-analysis
msc: ["26A03"]
level: undergrad
summary: x 를 x⁻¹ 로 바꾸면 ∞ 에서의 극한은 0 의 오른쪽 극한이 되고 −∞ 에서의 극한은 0 의 왼쪽 극한이 된다. 이것으로 ∞ 와 −∞ 에서의 극한의 사칙연산, 몫, 부등식, 조임 정리를 한쪽 극한에서 옮겨 오고, 역수 함수가 ±∞ 에서 0 으로 수렴한다는 것을 증명한다.
requires: [set, subset, open-sentence, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, real-valued-function, cluster-point, limit-of-a-function, one-sided-limit, limit-at-infinity]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 2.2.1절 Corollary 2.2.4 뒤 문단 (p.62); 3.5.1절 Lemma 3.5.5 뒤 문단 (p.146); 3.5.4절 연습문제 3.5.2 (p.148)
    checked: original
    note: "출처의 연습문제 3.5.2(p.148)는 f : [1, ∞) → ℝ 와 g(x) := f(1/x) 로 정한 g : (0, 1] → ℝ 에 대하여, 극한의 정의만 써서 lim_{x→0+} g(x) 가 있는 것과 lim_{x→∞} f(x) 가 있는 것이 같고 그때 둘이 같다는 것을 보이라고 한다. (1)은 이것을 정의역이 위로 유계가 아닌 일반 집합 S 로 넓힌 것이고, (1)의 (iv)는 거꾸로 방향을 따로 적은 것이다. 출처는 Lemma 3.5.5 뒤 문단(p.146)에서 그 보조정리(수열 판정)로 3.1.3절의 따름정리들의 ∞, −∞ 판을 거의 곧바로 얻는다고 하고 확인을 독자에게 맡긴다. 그 보조정리의 역방향은 n 마다 점을 하나씩 고르므로, 이 항목은 수열 판정 대신 (1)의 x ↦ x⁻¹ 변환과 one-sided-limit 의 (5)로 (2), (3)을 증명한다. 예시 '1/x 로 옮겨 구하는 극한'은 출처의 연습문제 3.5.2 를 한 함수에 쓴 것이다. 반례 'x⁻¹ 은 양수인데 극한은 0'은 출처 2.2.1절 Corollary 2.2.4 뒤 문단(p.62)이 x_n = −1/n, y_n = 1/n 으로 수열의 극한에서 엄격한 부등식이 등호를 허락하는 부등식이 될 수 있다고 적는 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "2.1 Functions and Limits, 소절 Limits at ±∞, trench_real_analysis.tex:3442–3446; 소절 Infinite Limits, tex:3575–3587, Example 2.1.15, tex:3627–3647; 연습문제 2.1.16, tex:4079–4082"
    checked: original
    note: "출처는 Theorem 2.1.3(유일성)과 Theorem 2.1.4(합·차·곱·몫)가 x_0 를 ∞ 나 −∞ 로 바꾸어도 성립한다고 적고(tex:3442–3446, 3575–3587) 증명을 어떻게 고칠지는 연습문제 2.1.16 으로 둔다. 이 항목의 (2)가 그 합·차·곱·몫이고, 상수배·절댓값·부등식·조임 (3)도 함께 둔다. 예시 '1/x 로 옮겨 구하는 극한'은 분자와 분모를 x 의 거듭제곱으로 나누어 x⁻¹ 의 극한으로 바꾼다는 점에서 출처 Example 2.1.15(tex:3627–3647)와 같은 발상이다. 확인 질문 '(x + 1)/(2x) 의 −∞ 에서의 극한은 무엇인가?'도 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 경계 경우의 설명 문장, 출처 줄 범위, 넓은 줄 수식을 고쳤다"
added: 2026-11-29
---

:::statement
위로 유계·아래로 유계는 [[upper-bound-and-supremum]]의 것이고, 실함수와 그 합, 차, 곱, 상수배, 절댓값, 몫, 제한은 [[real-valued-function]]의 것이다. $\infty$와 $-\infty$에서의 수렴, "충분히 큰 $x$에서 성립한다", 기호 $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$는 [[limit-at-infinity|무한대에서의 극한]]의 것이고, 집합 $A_{<c}$, $A_{>c}$, 한쪽에서 수렴한다는 것, "$c$의 왼쪽·오른쪽 가까이에서 성립한다", 기호 $\lim_{x \to c^-}$, $\lim_{x \to c^+}$는 [[one-sided-limit|한쪽 극한]]의 것이다. $S$를 $\mathbb{R}$의 부분집합, $f$, $g$, $h$를 $S$ 위의 실함수, $k$, $a$, $b$, $L$, $L_1$, $L_2$를 실수라 하자.

**충분히 작은 $x$에서.** $S$가 아래로 유계가 아닐 때, $S$의 원소 $x$에 관한 열린 문장 $P(x)$가 **충분히 작은 $x$에서 성립한다**는 것은 정확히, 어떤 실수 $K$가 있어 $x \in S$이고 $x < K$인 모든 $x$에서 $P(x)$가 참일 때이다. [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해, $f$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 모든 양의 실수 $\varepsilon$에 대하여 "$|f(x) - L| < \varepsilon$"이 충분히 작은 $x$에서 성립할 때이다.

다음이 성립한다. (1)–(3)에서는 $S$가 위로 유계가 아니라 한다.

1. ($x$를 $x^{-1}$로 바꾸기) $T = \{t \in \mathbb{R} : 0 < t \text{이고 } t^{-1} \in S\}$로 두고, $S$ 위의 실함수 $u$마다 $u^*(t) = u(t^{-1})$로 정한 $u^* : T \to \mathbb{R}$를 생각하자.
   - (i) $T_{>0} = T$이고, $0$은 $T$의 집적점이다.
   - (ii) $S$의 원소 $x$에 관한 열린 문장 $P(x)$가 충분히 큰 $x$에서 성립하는 것은 정확히, $T$의 원소 $t$에 관한 열린 문장 $P(t^{-1})$이 $0$의 오른쪽 가까이에서 성립할 때이다.
   - (iii) $u$가 $\infty$에서 $L$로 수렴하는 것은 정확히 $u^*$가 $0$에서 오른쪽에서 $L$로 수렴할 때이다. 따라서 둘 가운데 하나가 수렴하면 $\lim_{x \to \infty} u(x) = \lim_{t \to 0^+} u(t^{-1})$이다.
   - (iv) (거꾸로) $U \subseteq \mathbb{R}$이고 $0$이 $U_{>0}$의 집적점이며 $v : U \to \mathbb{R}$가 실함수라 하자. $S' = \{x \in \mathbb{R} : 0 < x \text{이고 } x^{-1} \in U\}$는 위로 유계가 아니고, $v$가 $0$에서 오른쪽에서 $L$로 수렴하는 것은 정확히 $w(x) = v(x^{-1})$로 정한 $w : S' \to \mathbb{R}$가 $\infty$에서 $L$로 수렴할 때이다.
2. (사칙연산) $f$, $g$가 $\infty$에서 각각 $L_1$, $L_2$로 수렴한다고 하자.
   - (i) $f + g$, $f - g$, $fg$, $kf$, $|f|$는 $\infty$에서 각각 $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$로 수렴한다.
   - (ii) "$|f(x)| < |L_1| + 1$"이 충분히 큰 $x$에서 성립한다.
   - (iii) $L_2 \ne 0$이라 하고 $Z = \{x \in S : g(x) \ne 0\}$으로 두자. 그러면 "$g(x) \ne 0$"이 충분히 큰 $x$에서 성립하고, $Z$는 위로 유계가 아니며, $1/g : Z \to \mathbb{R}$와 $f/g : Z \to \mathbb{R}$는 $\infty$에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴한다.
3. (부등식과 조임) $f$, $g$가 $\infty$에서 각각 $L_1$, $L_2$로 수렴한다고 하자.
   - (i) $a < L_1$이면 "$a < f(x)$"가, $L_1 < b$이면 "$f(x) < b$"가 충분히 큰 $x$에서 성립한다.
   - (ii) "$f(x) \le g(x)$"가 충분히 큰 $x$에서 성립하면 $L_1 \le L_2$이다. "$a \le f(x)$"가 충분히 큰 $x$에서 성립하면 $a \le L_1$이고, "$f(x) \le b$"가 충분히 큰 $x$에서 성립하면 $L_1 \le b$이다.
   - (iii) (조임) "$f(x) \le h(x) \le g(x)$"가 충분히 큰 $x$에서 성립하고 $L_1 = L_2$이면, $h$는 $\infty$에서 $L_1$로 수렴한다.
4. (역수 함수) $0 \notin S$이고 $r(x) = x^{-1}$로 정한 $r : S \to \mathbb{R}$를 생각하자. $S$가 위로 유계가 아니면 $r$는 $\infty$에서 $0$으로 수렴하고, $S$가 아래로 유계가 아니면 $r$는 $-\infty$에서 $0$으로 수렴한다.
5. ($-\infty$) $S$가 아래로 유계가 아니라 하자.
   - (i) $T^- = \{t \in \mathbb{R} : t < 0 \text{이고 } t^{-1} \in S\}$로 두면 $T^-_{<0} = T^-$이고 $0$은 $T^-$의 집적점이다. $S$의 원소 $x$에 관한 열린 문장 $P(x)$가 충분히 작은 $x$에서 성립하는 것은 정확히 $P(t^{-1})$이 $0$의 왼쪽 가까이에서 성립할 때이고, $f$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 $f(t^{-1})$로 정한 $T^-$ 위의 실함수가 $0$에서 왼쪽에서 $L$로 수렴할 때이다.
   - (ii) (반사) $R = \{t \in \mathbb{R} : -t \in S\}$로 두면, $P(x)$가 충분히 작은 $x$에서 성립하는 것은 정확히 $R$의 원소 $t$에 관한 열린 문장 $P(-t)$가 충분히 큰 $t$에서 성립할 때이다.
   - (iii) (2)와 (3)에서 "$\infty$"를 "$-\infty$"로, "충분히 큰"을 "충분히 작은"으로, "위로 유계가 아니며"를 "아래로 유계가 아니며"로 바꾼 것이 성립한다.
:::

:::english
Bounded above and bounded below are as in [[upper-bound-and-supremum]]; real-valued functions and their sum, difference, product, constant multiple, absolute value, quotient and restriction are as in [[real-valued-function]]. Convergence at $\infty$ and $-\infty$, "holds for large $x$" and the symbols $\lim_{x \to \infty}$, $\lim_{x \to -\infty}$ are as in [[limit-at-infinity]]; the sets $A_{<c}$, $A_{>c}$, one-sided convergence, "holds near $c$ on the left/right" and the symbols $\lim_{x \to c^-}$, $\lim_{x \to c^+}$ are as in [[one-sided-limit]]. Let $S$ be a subset of $\mathbb{R}$, $f$, $g$, $h$ real-valued functions on $S$, and $k$, $a$, $b$, $L$, $L_1$, $L_2$ real numbers.

**For small $x$.** When $S$ is not bounded below, an open sentence $P(x)$ about elements $x$ of $S$ **holds for small $x$** exactly when there is a real number $K$ such that $P(x)$ is true for every $x \in S$ with $x < K$. By the definition in [[limit-at-infinity]], $f$ converges to $L$ at $-\infty$ exactly when for every positive real number $\varepsilon$, "$|f(x) - L| < \varepsilon$" holds for small $x$.

The following hold. In (1)–(3), $S$ is assumed not bounded above.

1. (Replacing $x$ by $x^{-1}$) Let $T = \{t \in \mathbb{R} : 0 < t \text{ and } t^{-1} \in S\}$, and for each real-valued function $u$ on $S$ consider $u^* : T \to \mathbb{R}$ defined by $u^*(t) = u(t^{-1})$.
   - (i) $T_{>0} = T$, and $0$ is a cluster point of $T$.
   - (ii) An open sentence $P(x)$ about elements $x$ of $S$ holds for large $x$ exactly when the open sentence $P(t^{-1})$ about elements $t$ of $T$ holds near $0$ on the right.
   - (iii) $u$ converges to $L$ at $\infty$ exactly when $u^*$ converges to $L$ from the right at $0$. Hence, if either converges, $\lim_{x \to \infty} u(x) = \lim_{t \to 0^+} u(t^{-1})$.
   - (iv) (Conversely) Let $U \subseteq \mathbb{R}$ be such that $0$ is a cluster point of $U_{>0}$, and let $v : U \to \mathbb{R}$ be a real-valued function. Then $S' = \{x \in \mathbb{R} : 0 < x \text{ and } x^{-1} \in U\}$ is not bounded above, and $v$ converges to $L$ from the right at $0$ exactly when $w : S' \to \mathbb{R}$ defined by $w(x) = v(x^{-1})$ converges to $L$ at $\infty$.
2. (Arithmetic) Suppose $f$, $g$ converge at $\infty$ to $L_1$, $L_2$ respectively.
   - (i) $f + g$, $f - g$, $fg$, $kf$, $|f|$ converge at $\infty$ to $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$ respectively.
   - (ii) "$|f(x)| < |L_1| + 1$" holds for large $x$.
   - (iii) Suppose $L_2 \ne 0$ and let $Z = \{x \in S : g(x) \ne 0\}$. Then "$g(x) \ne 0$" holds for large $x$, $Z$ is not bounded above, and $1/g : Z \to \mathbb{R}$ and $f/g : Z \to \mathbb{R}$ converge at $\infty$ to $L_2^{-1}$ and $L_1/L_2$ respectively.
3. (Inequalities and squeeze) Suppose $f$, $g$ converge at $\infty$ to $L_1$, $L_2$ respectively.
   - (i) If $a < L_1$, then "$a < f(x)$" holds for large $x$; if $L_1 < b$, then "$f(x) < b$" holds for large $x$.
   - (ii) If "$f(x) \le g(x)$" holds for large $x$, then $L_1 \le L_2$. If "$a \le f(x)$" holds for large $x$, then $a \le L_1$; if "$f(x) \le b$" holds for large $x$, then $L_1 \le b$.
   - (iii) (Squeeze) If "$f(x) \le h(x) \le g(x)$" holds for large $x$ and $L_1 = L_2$, then $h$ converges to $L_1$ at $\infty$.
4. (The reciprocal function) Suppose $0 \notin S$ and consider $r : S \to \mathbb{R}$ defined by $r(x) = x^{-1}$. If $S$ is not bounded above, $r$ converges to $0$ at $\infty$; if $S$ is not bounded below, $r$ converges to $0$ at $-\infty$.
5. ($-\infty$) Suppose $S$ is not bounded below.
   - (i) Let $T^- = \{t \in \mathbb{R} : t < 0 \text{ and } t^{-1} \in S\}$. Then $T^-_{<0} = T^-$ and $0$ is a cluster point of $T^-$. An open sentence $P(x)$ about elements $x$ of $S$ holds for small $x$ exactly when $P(t^{-1})$ holds near $0$ on the left, and $f$ converges to $L$ at $-\infty$ exactly when the real-valued function on $T^-$ given by $f(t^{-1})$ converges to $L$ from the left at $0$.
   - (ii) (Reflection) Let $R = \{t \in \mathbb{R} : -t \in S\}$. Then $P(x)$ holds for small $x$ exactly when the open sentence $P(-t)$ about elements $t$ of $R$ holds for large $t$.
   - (iii) The statements obtained from (2) and (3) by replacing "$\infty$" with "$-\infty$", "large" with "small", and "is not bounded above" with "is not bounded below" hold.
:::

## 직관

$x$가 한없이 커지는 것과 $t = x^{-1}$이 오른쪽에서 $0$으로 다가가는 것은 같은 움직임을 두 눈금으로 본 것입니다. 기차의 위치를 출발점에서 잰 거리 $x$로 적든, 그 역수 $t$로 적든, 기차가 멀어지는 것은 $t$가 $0$에 가까워지는 것입니다. 그래서 $\infty$에서의 극한에 대한 성질은 $0$의 오른쪽 극한에 대한 성질을 눈금만 바꾸어 읽으면 됩니다((1)). 비유가 맞지 않는 곳은 정의역입니다. $x$가 정의역에 있어야 $x^{-1}$이 $T$에 있으므로, $T$는 $S$의 양수 원소의 역수만 모은 집합이고 $S$의 $0$ 이하인 원소는 버려집니다. $\infty$에서의 극한은 큰 $x$만 보므로 그것이 문제가 되지 않습니다.

[[one-sided-limit|한쪽 극한]]의 사칙연산, 부등식, 조임 정리는 이미 증명되어 있으므로, (2)와 (3)은 (1)로 옮겨 오기만 하면 됩니다. $-\infty$는 $x^{-1}$로 $0$의 왼쪽 극한과 바꿀 수도 있고((5)의 (i)), $x$를 $-x$로 바꾸어 $\infty$로 옮길 수도 있습니다((5)의 (ii)). 아래 증명은 뒤의 길로 (2), (3)의 $-\infty$ 판을 얻습니다.

## 증명

:::idea
$u^*(t) = u(t^{-1})$로 두면 "$K$보다 큰 $x$"는 "$K^{-1}$보다 작은 양수 $t$"가 되어, $\infty$에서의 극한의 정의가 $0$의 오른쪽 극한의 정의로 바뀐다. 합, 곱, 몫은 이 바꾸기와 순서를 바꾸어도 같다.
:::

:::hint
(1)의 (ii)에서 $K$가 음수일 수도 있으므로, 먼저 $K$를 $\max\{K, 1\}$로 키워 양수로 만든 뒤 역수를 잡습니다.
:::

:::hint
(2)의 몫에서는 $(1/g)^*$의 정의역 $\{t > 0 : t^{-1} \in Z\}$가 $\{t \in T : g^*(t) \ne 0\}$과 같다는 것을 먼저 봅니다.
:::

:::proof
(K…)는 [[real-number-arithmetic]], (W…)는 [[real-order-axioms]]의 진술이다. "순서 성질 (6)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호, "실함수 (2)"는 [[real-valued-function]]의 번호, "한쪽 (5)"는 [[one-sided-limit]]의 번호(오른쪽 판과 왼쪽 판은 그 항목의 (8)), "무한 (2)"는 [[limit-at-infinity]]의 번호이다. 먼저 몇 사실을 본다.

- (ㄱ) $0 < a$인 실수 $a$에 대하여 $0 < a^{-1}$이고 $(a^{-1})^{-1} = a$이다. 순서 성질 (6)의 (i)과, (K1)에 의한 $a^{-1} a = 1$과 (K8)의 (iii)의 유일성 때문이다. $a \ne 0$이면 $a^{-1} \ne 0$이고 같은 까닭으로 $(a^{-1})^{-1} = a$이며, $(-a)^{-1} = -(a^{-1})$이다. 뒤의 것은 (K12)의 (iii)에 의해 $(-a)(-(a^{-1})) = a a^{-1} = 1$이고 (K8)의 (iii)의 유일성 때문이다.
- (ㄴ) $0 < p < q$이면 순서 성질 (6)의 (ii)에 의해 $0 < q^{-1} < p^{-1}$이다.

**1의 증명.** (i) $T$의 원소는 양수이므로 $T_{>0} = T$이다. 양수 $\delta$를 잡는다. 무한 (1)에 의해 $\delta^{-1} < x$인 $x \in S$가 있다. (ㄱ)에 의해 $0 < \delta^{-1} < x$이므로 (ㄴ)에 의해 $0 < x^{-1} < (\delta^{-1})^{-1} = \delta$이다. $t = x^{-1}$로 두면 (ㄱ)에 의해 $t^{-1} = x \in S$이므로 $t \in T$이고 $0 < t < \delta$이다. 한쪽 (2)의 (i)의 오른쪽 판을 $T$에 쓰면 $0$은 $T_{>0} = T$의 집적점이다.

(ii) $P(x)$가 충분히 큰 $x$에서 성립한다고 하자. $x \in S$, $K < x$이면 $P(x)$인 실수 $K$가 있다. $K' = \max\{K, 1\}$은 절댓값 (10)에 의해 $K$ 이상이고 $1$ 이상이므로 양수이다(순서 성질 (5)의 (ii)). $\delta_0 = K'^{-1}$은 (ㄱ)에 의해 양수이다. $t \in T$이고 $0 < t < \delta_0$이면 (ㄴ)과 (ㄱ)에 의해 $K' = (\delta_0)^{-1} < t^{-1}$이고, 순서 성질 (1)의 (v)에 의해 $K < t^{-1}$이며 $t^{-1} \in S$이므로 $P(t^{-1})$이 참이다. 따라서 $P(t^{-1})$은 $0$의 오른쪽 가까이에서 성립한다. 거꾸로 $t \in T$이고 $0 < t < \delta_0$이면 $P(t^{-1})$인 양수 $\delta_0$이 있다고 하자. $K = \delta_0^{-1}$로 두면 (ㄱ)에 의해 양수이다. $x \in S$이고 $K < x$이면 $0 < \delta_0^{-1} < x$이므로 (ㄴ)과 (ㄱ)에 의해 $0 < x^{-1} < \delta_0$이고, $t = x^{-1}$은 $t^{-1} = x \in S$이므로 $t \in T$이다. 따라서 $P(t^{-1})$, 곧 $P(x)$가 참이다.

(iii) (i)에 의해 $0$은 $T_{>0}$의 집적점이므로 한쪽 (1)의 오른쪽 판에 의해, $u^*$가 $0$에서 오른쪽에서 $L$로 수렴하는 것은 정확히 모든 양수 $\varepsilon$에 대하여 "$|u^*(t) - L| < \varepsilon$", 곧 "$|u(t^{-1}) - L| < \varepsilon$"이 $0$의 오른쪽 가까이에서 성립할 때이다. (ii)를 $P(x)$ = "$|u(x) - L| < \varepsilon$"에 쓰면 이것은 정확히 모든 양수 $\varepsilon$에 대하여 "$|u(x) - L| < \varepsilon$"이 충분히 큰 $x$에서 성립할 때, 곧 [[limit-at-infinity]]의 정의에 의해 $u$가 $\infty$에서 $L$로 수렴할 때이다. 둘째 문장은 두 기호가 같은 $L$을 가리킨다는 것이다.

(iv) 양수 $M$을 잡는다(실수 $M$에 대해서는 $\max\{M, 1\}$을 쓰면 된다). 한쪽 (2)의 (i)의 오른쪽 판에 의해 $0 < t < M^{-1}$인 $t \in U$가 있고, (ㄴ)과 (ㄱ)에 의해 $M < t^{-1}$이다. $x = t^{-1}$로 두면 $0 < x$이고 $x^{-1} = t \in U$이므로 $x \in S'$이다. 따라서 무한 (1)에 의해 $S'$은 위로 유계가 아니다. $S'$에 (iii)을 쓰자. $S'$에서 만든 집합 $\{t \in \mathbb{R} : 0 < t \text{이고 } t^{-1} \in S'\}$의 원소 $t$는 $0 < t$이고 (ㄱ)에 의해 $(t^{-1})^{-1} = t \in U$이며, 거꾸로 $t \in U_{>0}$이면 $t^{-1} \in S'$이다. 곧 그 집합은 $U_{>0}$이고, 그 위에서 $w^*(t) = w(t^{-1}) = v(t) = v|_{U_{>0}}(t)$이므로 실함수 (2)에 의해 $w^* = v|_{U_{>0}}$이다. (iii)에 의해 $w$가 $\infty$에서 $L$로 수렴하는 것은 정확히 $v|_{U_{>0}}$이 $0$에서 오른쪽에서 $L$로 수렴할 때이고, $U_{>0}$의 원소는 모두 $0$보다 크므로 한쪽 (6)의 (iv)의 오른쪽 판에 의해 이것은 정확히 $v|_{U_{>0}}$이 $0$에서 $L$로 수렴할 때, 곧 한쪽 극한의 정의에 의해 $v$가 $0$에서 오른쪽에서 $L$로 수렴할 때이다.

**4의 증명.** $S$가 위로 유계가 아니라 하자. (1)의 $T$의 원소 $t$에서 (ㄱ)에 의해 $r^*(t) = (t^{-1})^{-1} = t$이므로 실함수 (2)에 의해 $r^* = i_T$이다. 한쪽 (5)의 (i)의 오른쪽 판에 의해 $i_T$는 $0$에서 오른쪽에서 $0$으로 수렴하므로 (1)의 (iii)에 의해 $r$는 $\infty$에서 $0$으로 수렴한다. $-\infty$는 아래 (5)를 증명한 뒤에 본다.

**2와 3의 증명.** (1)의 기호를 쓴다. 실함수 (4)–(6)의 정의에서, $T$의 원소 $t$마다 $(f + g)^*(t) = f(t^{-1}) + g(t^{-1}) = (f^* + g^*)(t)$이므로 실함수 (2)에 의해 $(f + g)^* = f^* + g^*$이고, 같은 계산으로 $(f - g)^* = f^* - g^*$, $(fg)^* = f^* g^*$, $(kf)^* = k f^*$, $(|f|)^* = |f^*|$이다. (1)의 (iii)에 의해 $f^*$, $g^*$는 $0$에서 오른쪽에서 각각 $L_1$, $L_2$로 수렴하고, (1)의 (i)에 의해 $0$은 $T_{>0}$의 집적점이다.

(2)의 (i): 한쪽 (5)의 (ii)의 오른쪽 판에 의해 $f^* + g^*$, $f^* - g^*$, $f^* g^*$, $k f^*$, $|f^*|$는 $0$에서 오른쪽에서 각각 $L_1 + L_2$, $L_1 - L_2$, $L_1 L_2$, $k L_1$, $|L_1|$로 수렴하고, 위의 등식과 (1)의 (iii)에 의해 $f + g$, $f - g$, $fg$, $kf$, $|f|$가 $\infty$에서 그렇다.

(2)의 (ii): 한쪽 (5)의 (iii)의 오른쪽 판에 의해 "$|f^*(t)| < |L_1| + 1$"이 $0$의 오른쪽 가까이에서 성립하고, (1)의 (ii)에 의해 "$|f(x)| < |L_1| + 1$"이 충분히 큰 $x$에서 성립한다.

(2)의 (iii): 한쪽 (5)의 (iv)의 오른쪽 판에 의해 "$g^*(t) \ne 0$"이 $0$의 오른쪽 가까이에서 성립하고, (1)의 (ii)에 의해 "$g(x) \ne 0$"이 충분히 큰 $x$에서 성립한다. 무한 (2)의 (ii)에 의해 $\{x \in S : g(x) \ne 0\} = Z$는 위로 유계가 아니다. $Z$에 (1)을 쓰면 $T_Z = \{t \in \mathbb{R} : 0 < t \text{이고 } t^{-1} \in Z\}$는 정확히 $g^*(t) \ne 0$인 $t \in T$의 집합이다. 실함수 (5)의 정의에서 $T_Z$의 원소 $t$마다 $(1/g)^*(t) = g(t^{-1})^{-1} = (1/g^*)(t)$, $(f/g)^*(t) = f(t^{-1})/g(t^{-1}) = (f^*/g^*)(t)$이므로 실함수 (2)에 의해 $(1/g)^* = 1/g^*$, $(f/g)^* = f^*/g^*$이다. 한쪽 (5)의 (iv)의 오른쪽 판에 의해 $1/g^*$와 $f^*/g^*$는 $0$에서 오른쪽에서 각각 $L_2^{-1}$, $L_1/L_2$로 수렴하고, $Z$ 위의 함수에 (1)의 (iii)을 쓰면 $1/g$와 $f/g$는 $\infty$에서 그렇다.

(3)의 (i): 한쪽 (5)의 (v)의 오른쪽 판에 의해 "$a < f^*(t)$", "$f^*(t) < b$"가 각각 $0$의 오른쪽 가까이에서 성립하고, (1)의 (ii)로 옮긴다.

(3)의 (ii): "$f(x) \le g(x)$"가 충분히 큰 $x$에서 성립하면 (1)의 (ii)에 의해 "$f^*(t) \le g^*(t)$"가 $0$의 오른쪽 가까이에서 성립하고, 한쪽 (5)의 (vi)의 오른쪽 판에 의해 $L_1 \le L_2$이다. 나머지 두 문장도 (1)의 (ii)로 옮긴 뒤 같은 번호를 쓴다.

(3)의 (iii): (1)의 (ii)에 의해 "$f^*(t) \le h^*(t) \le g^*(t)$"가 $0$의 오른쪽 가까이에서 성립하고, 한쪽 (5)의 (vii)의 오른쪽 판에 의해 $h^*$는 $0$에서 오른쪽에서 $L_1$로 수렴한다. (1)의 (iii)에 의해 $h$는 $\infty$에서 $L_1$로 수렴한다.

**5의 증명.** (i) $T^-$의 원소는 음수이므로 $T^-_{<0} = T^-$이다. 양수 $\delta$를 잡으면 무한 (9)의 (i)에 의해 $x < -\delta^{-1}$인 $x \in S$가 있다. 순서 성질 (3)의 (iii)에 의해 $0 < \delta^{-1} < -x$이고 (ㄴ), (ㄱ)에 의해 $0 < (-x)^{-1} < \delta$이므로, (ㄱ)과 순서 성질 (3)의 (ii), (iii)에 의해 $t = x^{-1} = -((-x)^{-1})$은 $-\delta < t < 0$이고 $t^{-1} = x \in S$이다. 곧 $t \in T^-$이고, 한쪽 (2)의 (i)에 의해 $0$은 $T^-_{<0} = T^-$의 집적점이다.

$P(x)$가 충분히 작은 $x$에서 성립한다고 하자. $x \in S$, $x < K$이면 $P(x)$인 $K$가 있다. $K' = \min\{K, -1\}$은 절댓값 (10)에 의해 $K$ 이하이고 $-1$ 이하이므로 음수이며, $\delta_0 = (-K')^{-1}$은 (ㄱ)에 의해 양수이다. $t \in T^-$이고 $-\delta_0 < t < 0$이면 $0 < -t < \delta_0$이므로 (ㄴ), (ㄱ)에 의해 $-K' < (-t)^{-1}$이고, (ㄱ)과 순서 성질 (3)의 (iii)에 의해 $t^{-1} = -((-t)^{-1}) < K' \le K$이다. $t^{-1} \in S$이므로 $P(t^{-1})$이 참이다. 거꾸로 $t \in T^-$이고 $-\delta_0 < t < 0$이면 $P(t^{-1})$인 양수 $\delta_0$이 있다고 하자. $K = -\delta_0^{-1}$로 두자. $x \in S$이고 $x < K$이면 $0 < \delta_0^{-1} < -x$이므로 (ㄴ)에 의해 $0 < (-x)^{-1} < \delta_0$이고, $t = x^{-1} = -((-x)^{-1})$은 $-\delta_0 < t < 0$이며 $t^{-1} = x \in S$이므로 $t \in T^-$이다. 따라서 $P(t^{-1})$, 곧 $P(x)$가 참이다.

마지막 문장: $f^\circ(t) = f(t^{-1})$로 정한 $f^\circ : T^- \to \mathbb{R}$에 대하여, 한쪽 (1)에 의해 $f^\circ$가 $0$에서 왼쪽에서 $L$로 수렴하는 것은 정확히 모든 양수 $\varepsilon$에 대하여 "$|f(t^{-1}) - L| < \varepsilon$"이 $0$의 왼쪽 가까이에서 성립할 때이고, 방금 보인 것에 의해 정확히 "$|f(x) - L| < \varepsilon$"이 충분히 작은 $x$에서 성립할 때, 곧 $f$가 $-\infty$에서 $L$로 수렴할 때이다.

(ii) (K9)에 의해 $-(-x) = x$이므로 $x \in S$인 것은 정확히 $-x \in R$일 때이다. $P(x)$가 충분히 작은 $x$에서 성립하면 $x \in S$, $x < K$일 때 $P(x)$인 $K$가 있다. $t \in R$이고 $-K < t$이면 $-t \in S$이고 순서 성질 (3)의 (iii)에 의해 $-t < K$이므로 $P(-t)$가 참이다. 거꾸로 $t \in R$, $K' < t$일 때 $P(-t)$인 $K'$이 있으면, $x \in S$이고 $x < -K'$일 때 $-x \in R$이고 $K' < -x$이므로 $P(-(-x))$, 곧 $P(x)$가 참이다.

(iii) $S$ 위의 실함수 $u$마다 $u^\flat(t) = u(-t)$로 정한 $u^\flat : R \to \mathbb{R}$를 생각한다. 무한 (9)의 (ii)에 의해 $R$은 위로 유계가 아니고, $u$가 $-\infty$에서 $L$로 수렴하는 것은 정확히 $u^\flat$이 $\infty$에서 $L$로 수렴할 때이다. 실함수 (2)와 (4)에 의해 $(f + g)^\flat = f^\flat + g^\flat$, $(f - g)^\flat = f^\flat - g^\flat$, $(fg)^\flat = f^\flat g^\flat$, $(kf)^\flat = k f^\flat$, $(|f|)^\flat = |f^\flat|$이다. 따라서 (2)의 (i)의 $-\infty$ 판은 (2)의 (i)을 $R$ 위의 $f^\flat$, $g^\flat$에 쓰고 무한 (9)의 (ii)로 되돌리면 된다. (2)의 (ii)와 (3)의 판은, (2)의 (ii)와 (3)을 $f^\flat$, $g^\flat$, $h^\flat$에 쓰고 위 (ii)로 "충분히 큰 $t$"를 "충분히 작은 $x$"로 옮기면 된다(그 열린 문장들은 $P(-t)$ 꼴이다). (2)의 (iii)의 판: (2)의 (iii)을 $f^\flat$, $g^\flat$에 쓰면 "$g^\flat(t) \ne 0$"이 충분히 큰 $t$에서 성립하므로 (ii)에 의해 "$g(x) \ne 0$"이 충분히 작은 $x$에서 성립한다. $Z$에서 만든 집합 $R_Z = \{t \in \mathbb{R} : -t \in Z\}$는 정확히 $g^\flat(t) \ne 0$인 $t \in R$의 집합이고, (2)의 (iii)에 의해 위로 유계가 아니므로 무한 (9)의 (ii)에 의해 $Z$는 아래로 유계가 아니다. $R_Z$ 위에서 실함수 (5)에 의해 $(1/g)^\flat = 1/g^\flat$, $(f/g)^\flat = f^\flat/g^\flat$이고, 이 둘은 (2)의 (iii)에 의해 $\infty$에서 $L_2^{-1}$, $L_1/L_2$로 수렴하므로, $Z$ 위의 함수에 무한 (9)의 (ii)를 쓰면 $1/g$, $f/g$는 $-\infty$에서 그렇다.

**4의 증명 (계속).** $S$가 아래로 유계가 아니라 하자. 위 (iii)의 기호로 $R$의 원소 $t$에서 (ㄱ)에 의해 $r^\flat(t) = (-t)^{-1} = -(t^{-1})$이다. $0 \notin R$이므로($-0 = 0 \notin S$) $t^{-1}$로 정한 $R$ 위의 함수 $r_R$이 있고, 앞 문단에 의해 $r_R$은 $\infty$에서 $0$으로 수렴한다. $r^\flat = (-1) r_R$이므로 (2)의 (i)에 의해 $r^\flat$은 $\infty$에서 $(-1) \cdot 0 = 0$으로 수렴하고, 무한 (9)의 (ii)에 의해 $r$는 $-\infty$에서 $0$으로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[1/x 로 옮겨 구하는 극한]
$S = \{x \in \mathbb{R} : 0 < x\}$ 위에서 $f(x) = (5x - 2)(x + 3)^{-1}$로 정한 $f : S \to \mathbb{R}$를 봅니다. $0 < x$이면 $0 < x + 3$이므로 $f$는 정해집니다. $S$는 위로 유계가 아닙니다([[limit-at-infinity]]의 (1); 실수 $M$에 대하여 $\max\{M, 0\} + 1$이 $S$의 원소이고 $M$보다 큽니다). (1)의 $T$는 $\{t : 0 < t\}$이고, $t \in T$이면 분자와 분모에 $t$를 곱해(계산 법칙 (K3), (K8)의 (iii))
$$
\begin{aligned}
f^*(t) &= (5t^{-1} - 2)(t^{-1} + 3)^{-1} \\
&= (5 - 2t)(1 + 3t)^{-1}
\end{aligned}
$$
입니다. [[one-sided-limit|한쪽 극한]]의 (5)의 (i), (ii)의 오른쪽 판에 의해 $5 - 2t$는 $0$에서 오른쪽에서 $5$로, $1 + 3t$는 $1$로 수렴하고, (5)의 (iv)의 오른쪽 판에 의해 $f^*$는 $5 \cdot 1^{-1} = 5$로 수렴합니다. (1)의 (iii)에 의해 $\lim_{x \to \infty} f(x) = 5$입니다.
:::

:::counterexample[x⁻¹ 은 양수인데 극한은 0]
$S = \{x \in \mathbb{R} : 0 < x\}$ 위의 $r(x) = x^{-1}$과 값이 $0$인 상수함수 $u$를 봅니다. 모든 $x \in S$에서 $u(x) = 0 < r(x)$입니다([[order-properties-of-reals]]의 (6)의 (i)). 그러나 (4)에 의해 $r$의 $\infty$에서의 극한은 $0$이고 $u$의 극한도 $0$이어서, 두 극한 사이에는 $<$가 아니라 등호가 성립합니다. (3)의 (ii)가 $\le$로만 말하는 까닭이 이것입니다. 충분히 큰 $x$에서 $f(x) < g(x)$이어도 $L_1 < L_2$라고 할 수는 없습니다.
:::

## 확인 질문

:::check[(x + 1)/(2x) 의 −∞ 에서의 극한은 무엇인가?]
$2^{-1}$입니다. $S = \{x \in \mathbb{R} : x < 0\}$ 위에서 봅니다. $S$는 아래로 유계가 아닙니다(실수 $M$에 대하여 $\min\{M, 0\} - 1$이 $S$의 원소이고 $M$보다 작습니다). $x \in S$이면 (K3), (K8)의 (iii)에 의해 $(x + 1)(2x)^{-1} = 2^{-1} + 2^{-1} x^{-1}$입니다. $0 \notin S$이므로 (4)에 의해 $x^{-1}$은 $-\infty$에서 $0$으로 수렴합니다. 값이 $2^{-1}$인 상수함수 $u$는 모든 $x \in S$에서 $|u(x) - 2^{-1}| = 0 < \varepsilon$이므로 정의에 의해 $-\infty$에서 $2^{-1}$로 수렴합니다. (5)의 (iii)이 말하는 (2)의 (i)의 $-\infty$ 판(합과 상수배)에 의해 $2^{-1} + 2^{-1}x^{-1}$은 $2^{-1} + 2^{-1} \cdot 0 = 2^{-1}$로 수렴합니다.
:::

:::check[$fg$가 $\infty$에서 수렴하면 $f$와 $g$도 수렴하는가?]
그렇지 않습니다. $S = \{x \in \mathbb{R} : 0 < x\}$ 위의 항등함수 $f(x) = x$와 $g(x) = x^{-1}$에서 $fg$는 값이 $1$인 상수함수이므로 $1$로 수렴합니다. 그러나 $f$는 수렴하지 않습니다. $f$가 $\infty$에서 어떤 $L$로 수렴한다면 (2)의 (ii)에 의해 "$x < |L| + 1$"이 충분히 큰 $x$에서 성립하고, [[limit-at-infinity]]의 (2)의 (ii)에 의해 집합 $\{x \in S : x < |L| + 1\}$은 위로 유계가 아니어야 하지만, $|L| + 1$이 그 상계이므로 모순입니다. (2)의 (i)은 두 함수가 모두 수렴할 때만 말합니다.
:::
