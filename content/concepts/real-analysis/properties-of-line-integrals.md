---
title: 선적분의 성질
title_en: Properties of Line Integrals
aliases: [선적분의 성질, 선적분의 선형성, 선적분의 뒤집기, 선적분의 어림, properties of line integrals, ML inequality for line integrals]
kind: theorem
field: real-analysis
msc: ["26B15"]
level: undergrad
summary: "벡터장의 선적분은 벡터장에 대해 선형이고 곡선의 상 위의 값만으로 정해지며, 곡선을 쪼개면 두 적분의 합이 되고 곡선열을 이으면 더해진다. 곡선이나 곡선열을 뒤집으면 부호가 바뀌고, 상수 곡선을 따른 선적분은 0 이며, 상 위에서 ‖F‖ ≤ M 이면 |∫_γ F| ≤ Mℓ(γ) 이다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, real-function-space, inner-product-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, subspace-and-continuity, continuity-of-maps-into-rn, continuity-agrees-with-analysis, derivative, curves-and-mean-value-inequality, extreme-value-theorem, riemann-integral, oriented-integral, additivity-of-the-integral, linearity-of-the-integral, monotonicity-of-the-integral, change-of-variables, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, rearranging-a-finite-sum, curve-on-a-closed-interval, chain-of-curves, length-of-a-curve, line-integral-of-a-function, vector-field-and-line-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.1소절 Piecewise smooth paths, Example 9.2.2 (p.71); 9.2.2소절 Path integral of a one-form, Proposition 9.2.10 (p.75), Proposition 9.2.12 (p.76), Example 9.2.13 뒤 문단 (pp.77–78); 9.2.4소절 Exercises, Exercise 9.2.3, Exercise 9.2.4 (p.81), Exercise 9.2.12 (p.82); 9.3.1소절 Proposition 9.3.4 의 증명 (p.86); 10.6절 Green's theorem, Theorem 10.6.4 의 증명 (p.130), Example 10.6.5 (p.131), 10.6.1소절 Exercise 10.6.4 (p.133)"
    checked: original
    note: "출처 Proposition 9.2.10 은 조각마다 매끄러운 경로 γ : [a, c] → ℝⁿ 과 b ∈ (a, c) 에 대하여 ∫_γ ω = ∫_{γ|[a,b]} ω + ∫_{γ|[b,c]} ω 를 진술하고, 증명은 리만 적분의 덧셈을 쓰면 된다며 Exercise 9.2.3 으로 남긴다. (3)은 이것을 연속미분가능한 곡선에 대해 쓴 것이다. 출처 Proposition 9.2.12 는 조각마다 매끄러운 다시 매기기에서 방향을 뒤집으면 적분의 부호가 바뀐다고 진술하며 그 증명을 Exercise 9.2.4 로 남긴다. (5)의 뒤집은 곡선 γ⁻ 는 그 한 경우이고, 이 항목은 일차 치환으로 직접 증명한다. 출처는 Example 9.2.13 뒤 문단에서 γ 가 상수이면 γ′ = 0 이어서 모든 일차 미분형식의 적분이 0 이라고 적는다. (6)은 이것이다. 출처 Exercise 9.2.12 는 끝점과 시작점이 같은 두 경로를 이어 붙인 경로를 따른 적분이 두 적분의 합임을 보이게 한다. (4)의 (ii)는 이것을 곡선열로 쓴 것이다. 출처는 9.2–9.3절과 그 연습문제에서 경로 적분의 선형성((1))과 크기의 어림((7))을 명제로 진술하지 않는다(검색어 'linear', 'estimate', 'bounded by', '∫ … ≤', 'length of', 'ℓ(γ)' 로 책 전체를 찾았고 9.2.4·9.3.3소절의 연습문제를 처음부터 읽었다). (7)은 이 사이트의 '함수의 선적분'의 (3)의 어림과 같은 꼴이다. 출처 10.6절 Green 정리의 증명(p.130)은 ∫_{∂U} P dx + Q dy = ∫_{∂U} P dx + ∫_{∂U} Q dy 를 명제를 인용하지 않고 쓴다. (4)와 (5)에서 나오는 '곡선 뒤에 그 뒤집은 곡선을 이은 곡선열을 따른 선적분은 0'(첫째 확인 질문)은 출처 Example 10.6.5(p.131)가 두 영역이 함께 갖는 점선을 서로 반대 방향으로 지나 그 적분들이 지워진다고 적는 것, 출처 Proposition 9.3.4 의 증명(p.86)이 거꾸로 간 β 의 적분이 β 의 적분의 −1 배라고 적는 것과 같은 사실이다. 예시 '정사각형 둘레를 도는 ∫ −y dx'의 꺾은선은 출처 Example 9.2.2 가 조각마다 매끄러운 경로의 예로 드는 경로(단위 정사각형의 둘레를 시계 반대 방향으로 한 번 돈다)와 같은 꼭짓점을 같은 차례로 지난다. 그 예시의 −y dx 는 출처 Exercise 10.6.4 (a)(p.133)가 양의 방향으로 도는 원판의 경계를 따라 적분하게 하는 일차 미분형식이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 '선형성과 어림은 명제로 없다'를 Lebl II 9.2절에서 다시 찾고, 다시 매기기 정리를 끝값만 쓰는 치환으로 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장, 그 성분, 벡터장의 선적분 $\int_\gamma F$, $\int_\Gamma F$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $\mathbb{R}^n$의 표준내적과 노름은 [[standard-inner-product|표준내적]]과 [[norm-in-inner-product-space|내적공간의 노름]]의 것이다. 연속미분가능한 곡선, 그 상, 상수 곡선, 제한 $\gamma|_{[c, d]}$, 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 곡선열, 그 상, 시작점, 끝점, 이은 곡선열, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]]의 것이며, 길이 $\ell(\gamma)$, $\ell(\Gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $F$와 $G$는 $U$ 위의 벡터장이고, $a < b$이며 $\gamma : [a, b] \to \mathbb{R}^n$은 $U$ 안의 연속미분가능한 곡선이다.

1. (선형성) 실수 $\alpha$, $\beta$에 대하여 $x$에서의 값이 $\alpha F(x) + \beta G(x)$인 사상 $\alpha F + \beta G : U \to \mathbb{R}^n$은 $U$ 위의 벡터장이고
   $$
   \begin{aligned}
   &\int_\gamma (\alpha F + \beta G) \\
   &\quad = \alpha \int_\gamma F + \beta \int_\gamma G
   \end{aligned}
   $$
   이다. $\gamma$ 대신 $U$ 안의 곡선열이어도 같다.
2. (상 위의 값만으로 정해진다)
   - (i) $\gamma$의 상의 모든 점 $x$에서 $F(x) = G(x)$이면 $\int_\gamma F = \int_\gamma G$이다.
   - (ii) $V \subseteq U$가 열린집합이고 $\gamma$가 $V$ 안의 곡선이면, $F$를 $V$로 제한한 $F|_V$는 $V$ 위의 벡터장이고 $\int_\gamma F|_V = \int_\gamma F$이다.
   - (iii) $\gamma$ 대신 $U$ 안의 곡선열 $\Gamma$여도 (i), (ii)가 성립한다. (i)에서는 "$\gamma$의 상"을 "$\Gamma$의 상"으로, (ii)에서는 "$V$ 안의 곡선"을 "$V$ 안의 곡선열"로 읽는다.
3. (쪼개기) $a < c < b$인 실수 $c$에 대하여 $\gamma|_{[a, c]}$와 $\gamma|_{[c, b]}$는 $U$ 안의 연속미분가능한 곡선이고
   $$
   \int_\gamma F = \int_{\gamma|_{[a, c]}} F + \int_{\gamma|_{[c, b]}} F
   $$
   이다.
4. (곡선열)
   - (i) 곡선 하나로 된 곡선열 $(\gamma)$에 대하여 $\int_{(\gamma)} F = \int_\gamma F$이다.
   - (ii) $\Gamma$와 $\Delta$가 $U$ 안의 곡선열이고 $\Gamma$의 끝점이 $\Delta$의 시작점이면, $\Gamma$와 $\Delta$를 이은 곡선열은 $U$ 안의 곡선열이고 그것을 따른 선적분은 $\int_\Gamma F + \int_\Delta F$이다.
5. (뒤집기) $\gamma^-$는 $U$ 안의 곡선이고 $\int_{\gamma^-} F = -\int_\gamma F$이다. $\Gamma$가 $U$ 안의 곡선열이면 $\Gamma^-$도 그렇고 $\int_{\Gamma^-} F = -\int_\Gamma F$이다.
6. (상수 곡선) $\gamma$가 상수 곡선이면 $\int_\gamma F = 0$이다. 곡선열의 모든 곡선이 상수 곡선이면 그것을 따른 선적분은 $0$이다.
7. (어림)
   - (i) 실수 $M$이 $\gamma$의 상의 모든 점 $x$에서 $\lVert F(x) \rVert \le M$을 만족하면
     $$
     \left| \int_\gamma F \right| \le M\,\ell(\gamma)
     $$
     이다.
   - (ii) 그런 $M$이 있다. 곧 $\gamma$의 상의 모든 점 $x$에서 $\lVert F(x) \rVert \le \lVert F(\gamma(t_0)) \rVert$인 $t_0 \in [a, b]$가 있다.
   - (iii) $\Gamma$가 $U$ 안의 곡선열이고 실수 $M$이 $\Gamma$의 상의 모든 점 $x$에서 $\lVert F(x) \rVert \le M$을 만족하면 $\left| \int_\Gamma F \right| \le M\,\ell(\Gamma)$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open, $F$, $G$ vector fields on $U$, and $\gamma : [a, b] \to \mathbb{R}^n$ ($a < b$) a continuously differentiable curve in $U$.

1. (Linearity) $\alpha F + \beta G$ is a vector field and $\int_\gamma (\alpha F + \beta G) = \alpha \int_\gamma F + \beta \int_\gamma G$; the same holds for chains of curves in $U$.
2. (Dependence only on the image) (i) If $F = G$ on the image of $\gamma$, then $\int_\gamma F = \int_\gamma G$. (ii) If $V \subseteq U$ is open and $\gamma$ is a curve in $V$, then $F|_V$ is a vector field on $V$ and $\int_\gamma F|_V = \int_\gamma F$. (iii) The same holds for chains of curves.
3. (Splitting) For $a < c < b$, $\int_\gamma F = \int_{\gamma|_{[a, c]}} F + \int_{\gamma|_{[c, b]}} F$.
4. (Chains) (i) $\int_{(\gamma)} F = \int_\gamma F$. (ii) If the terminal point of $\Gamma$ is the initial point of $\Delta$, the integral along the joined chain is $\int_\Gamma F + \int_\Delta F$.
5. (Reversal) $\int_{\gamma^-} F = -\int_\gamma F$ and $\int_{\Gamma^-} F = -\int_\Gamma F$.
6. (Constant curves) If $\gamma$ is constant then $\int_\gamma F = 0$; likewise for a chain of constant curves.
7. (Estimate) (i) If $\lVert F(x) \rVert \le M$ on the image of $\gamma$, then $\left| \int_\gamma F \right| \le M\,\ell(\gamma)$. (ii) Such an $M$ exists: there is $t_0 \in [a, b]$ with $\lVert F(x) \rVert \le \lVert F(\gamma(t_0)) \rVert$ on the image. (iii) If $\lVert F(x) \rVert \le M$ on the image of a chain $\Gamma$, then $\left| \int_\Gamma F \right| \le M\,\ell(\Gamma)$.
:::

## 직관

선적분을 힘이 한 일로 보면 대부분이 바로 읽힙니다. 두 힘을 더하면 일도 더해지고((1)), 길을 둘로 끊어 가도 일의 합은 같으며((3), (4)), 같은 길을 거꾸로 가면 힘이 움직임을 거들던 곳에서 이제는 거스르므로 일의 부호가 바뀝니다((5)). 움직이지 않으면 일을 하지 않습니다((6)).

[[line-integral-of-a-function|함수의 선적분]]은 뒤집어도 값이 그대로였습니다. 그 피적분함수에는 속력 $\lVert \gamma'(t) \rVert$가 있어 방향을 잊기 때문입니다. 여기서는 $\gamma'(t)$가 그대로 내적에 들어가고, 뒤집은 곡선의 도함수는 $-\gamma'(a + b - t)$이므로 부호가 바뀝니다.

(7)의 어림은 "힘의 크기가 $M$을 넘지 않으면 한 일은 $M$ 곱하기 움직인 거리를 넘지 않는다"는 것입니다. 코시–슈바르츠 부등식이 내적을 크기의 곱으로 누릅니다.

## 증명

:::idea
모든 번호는 피적분함수 $w_F(t) = \langle F(\gamma(t)), \gamma'(t) \rangle$에 대한 리만 적분의 성질로 돌아갑니다. 선형성은 내적과 적분의 선형성, 쪼개기는 구간 덧셈, 뒤집기는 기울기 $-1$인 일차 치환, 어림은 코시–슈바르츠 부등식과 적분의 단조성입니다. 곡선열에 대한 것은 유한 합의 성질입니다.
:::

:::hint
뒤집은 곡선의 피적분함수의 $t$에서의 값은 $\langle F(\gamma(a + b - t)), -\gamma'(a + b - t) \rangle = -w_F(a + b - t)$입니다. 여기에 $x$를 $-x + (a + b)$로 바꾸는 일차 치환을 하면 적분의 끝이 $b$에서 $a$로 바뀝니다.
:::

:::proof
"닫힌 곡선 ($n$)", "곡선열 ($n$)", "선적분 ($n$)"은 차례로 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], [[chain-of-curves|곡선열]], [[vector-field-and-line-integral|벡터장의 선적분]]의 번호이고, "연속 ($n$)", "선형 ($n$)", "단조 ($n$)", "합 ($n$)"은 차례로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]], [[linearity-of-the-integral|적분의 선형성]], [[monotonicity-of-the-integral|적분의 단조성]], [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 번호이다. 곡선 $\eta$와 벡터장 $H$에 대하여 $t$에서의 값이 $\langle H(\eta(t)), \eta'(t) \rangle$인 함수를 $w_{H,\eta}$로 쓰고, $\eta = \gamma$이면 $w_H$로 줄여 쓴다. 선적분 (1)에 의해 이 함수는 연속이고 리만 적분가능하다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]으로 한다.

**1의 증명.** 연속 (3)을 거리공간 $U$ 위의 사상에 쓰면 $\alpha F + \beta G$는 연속이므로 $U$ 위의 벡터장이다. [[standard-inner-product|표준내적]]의 (1)에 의해 표준내적은 내적이므로 첫째 자리에 대해 선형이고([[inner-product-space|내적과 내적공간]]의 조건), 모든 $t$에서
$$
\begin{aligned}
&w_{\alpha F + \beta G}(t) \\
&\quad = \alpha\,w_F(t) + \beta\,w_G(t)
\end{aligned}
$$
이다. 선형 (4)에 의해 $\int_a^b w_{\alpha F + \beta G} = \alpha \int_a^b w_F + \beta \int_a^b w_G$이다. 곡선열이면 곡선마다 이 등식을 쓰고 합 (1)과 (8)에 의해 더한다.

**2의 증명.** (i): 모든 $t$에서 $\gamma(t)$는 상의 점이므로 $F(\gamma(t)) = G(\gamma(t))$이고 $w_F = w_G$이다. (ii): [[subspace-and-continuity]]의 (2)에 의해 $F|_V$는 연속이므로 $V$ 위의 벡터장이다. 모든 $t$에서 $\gamma(t) \in V$이므로 $F|_V(\gamma(t)) = F(\gamma(t))$이고 두 피적분함수가 같다. (iii): 곡선열의 상은 곡선들의 상의 합집합이므로(곡선열의 정의) 곡선마다 (i), (ii)를 쓰면 더하는 항이 모두 같다.

**3의 증명.** 닫힌 곡선 (5)에 의해 $\gamma|_{[a, c]}$와 $\gamma|_{[c, b]}$는 연속미분가능한 곡선이고 그 도함수는 $\gamma'$의 제한이며, 그 상은 $\gamma$의 상의 부분집합이므로 $U$ 안의 곡선이다. 두 곡선을 따른 피적분함수는 $w_F$를 $[a, c]$와 $[c, b]$로 제한한 것이므로, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)에 의해 $\int_a^b w_F = \int_a^c w_F + \int_c^b w_F$이고 이것이 등식이다.

**4의 증명.** (i)은 정의와 [[finite-sum-of-reals]]의 (2)이다. (ii): 곡선열 (3)에 의해 $\Gamma = (\gamma_1, \dots, \gamma_k)$와 $\Delta = (\delta_1, \dots, \delta_l)$을 이은 곡선열은 $(\gamma_1, \dots, \gamma_k, \delta_1, \dots, \delta_l)$이고, 그 상은 두 상의 합집합이므로 $U$ 안의 곡선열이다. 그 선적분은 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (3)에 의해 $\int_\Gamma F + \int_\Delta F$이다.

**5의 증명.** 닫힌 곡선 (4)에 의해 $\gamma^-$는 $[a, b]$ 위의 연속미분가능한 곡선이고 상은 $\gamma$의 상과 같으므로 $U$ 안의 곡선이며, $(\gamma^-)'(t) = -\gamma'(a + b - t)$이다. 따라서 내적의 선형성에 의해
$$
\begin{aligned}
&w_{F,\gamma^-}(t) \\
&\quad = \langle F(\gamma(a + b - t)), \\
&\qquad\quad -\gamma'(a + b - t) \rangle \\
&\quad = (-1)\,w_F((-1)t + (a + b))
\end{aligned}
$$
이다. $w_F$는 $[a, b]$ 위의 연속함수이고 $t \in [a, b]$이면 $(-1)t + (a + b) \in [a, b]$이므로, [[change-of-variables|치환적분]]의 (3)을 $m = -1$, $k = a + b$로 쓰면 $\int_a^b w_{F,\gamma^-} = \int_b^a w_F$이다. [[oriented-integral|방향 있는 적분]]의 (1)에 의해 이것은 $-\int_a^b w_F = -\int_\gamma F$이다.

곡선열 (4)에 의해 $\Gamma = (\gamma_1, \dots, \gamma_k)$이면 $\Gamma^- = (\gamma_k^-, \dots, \gamma_1^-)$이고 그 상은 $\Gamma$의 상과 같으므로 $U$ 안의 곡선열이다. 곧 $\Gamma^-$의 $j$번째 곡선은 $(\gamma_{k+1-j})^-$이고, 위에서 그 선적분은 $-\int_{\gamma_{k+1-j}} F$이다. [[rearranging-a-finite-sum|유한 합의 재배열]]의 (4)의 (i)을 $m = 1$, $n = k$로 쓰면 $\sum_{j=1}^{k} \int_{\gamma_{k+1-j}} F = \sum_{j=1}^{k} \int_{\gamma_j} F$이므로, 합 (1)과 (8)에 의해 $\int_{\Gamma^-} F = -\int_\Gamma F$이다.

**6의 증명.** $\gamma$가 상수 곡선이면 모든 성분 $\gamma_j$가 상수함수이므로 모든 점에서 그 미분계수는 $0$이고([[derivative|미분계수와 도함수]]), 곡선의 미분계수의 정의([[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]])에 의해 모든 $t$에서 $\gamma'(t) = 0_{\mathbb{R}^n}$이다. 그래서 $w_F(t) = \langle F(\gamma(t)), 0_{\mathbb{R}^n} \rangle = 0$이고([[standard-inner-product|표준내적]]의 정의), [[riemann-integral]]의 (5)에 의해 $\int_a^b w_F = 0$이다. 곡선열이면 모든 항이 $0$이므로 합 (2)에 의해 합이 $0$이다.

**7의 증명.** (i): 모든 $t \in [a, b]$에서 $\gamma(t)$는 상의 점이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
|w_F(t)| &\le \lVert F(\gamma(t)) \rVert\,\lVert \gamma'(t) \rVert \\
&\le M\,\lVert \gamma'(t) \rVert
\end{aligned}
$$
이다. 뒤의 부등식은 $0 \le \lVert \gamma'(t) \rVert$이므로 [[order-properties-of-reals|실수의 순서 성질]]에 의해 성립한다. [[absolute-value|절댓값]]의 성질에 의해 $-M\lVert \gamma'(t) \rVert \le w_F(t) \le M\lVert \gamma'(t) \rVert$이다. 닫힌 곡선 (2)에 의해 $t$에서의 값이 $\lVert \gamma'(t) \rVert$인 함수는 연속이므로 리만 적분가능하고([[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3), [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)), 그 적분은 길이의 정의에 의해 $\ell(\gamma)$이다. 단조 (3)과 선형 (4)에 의해 $-M\ell(\gamma) \le \int_a^b w_F \le M\ell(\gamma)$이고, 절댓값의 성질에 의해 (i)이 성립한다.

(ii): 연속 (3)에 의해 $t$에서의 값이 $\lVert F(\gamma(t)) \rVert$인 함수 $[a, b] \to \mathbb{R}$는 연속이다(선적분 (1)의 증명처럼 $F \circ \gamma_U$와 노름의 합성). [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)과 [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 이 함수가 최댓값을 갖는 $t_0 \in [a, b]$가 있다. 상의 점 $x$는 어떤 $t$에서 $x = \gamma(t)$이므로 $\lVert F(x) \rVert \le \lVert F(\gamma(t_0)) \rVert$이다.

(iii): $\Gamma = (\gamma_1, \dots, \gamma_k)$의 각 $\gamma_j$의 상은 $\Gamma$의 상의 부분집합이므로 (i)에 의해 $-M\ell(\gamma_j) \le \int_{\gamma_j} F \le M\ell(\gamma_j)$이다. 합 (1), (3), (8)에 의해 $-M\ell(\Gamma) \le \int_\Gamma F \le M\ell(\Gamma)$이고(곡선열의 길이는 [[length-of-a-curve|곡선의 길이]]의 정의에 의해 $\sum_{j=1}^{k} \ell(\gamma_j)$이다), 절댓값의 성질에 의해 결론이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[정사각형 둘레를 도는 ∫ −y dx]
$U = \mathbb{R}^2$, $P(x, y) = -y$라 하고, $(0, 0)$, $(1, 0)$, $(1, 1)$, $(0, 1)$, $(0, 0)$을 차례로 잇는 꺾은선 $\Gamma$를 따라 $\int_\Gamma P\,dx$를 구해 봅시다. $\Gamma$는 닫힌 곡선열입니다.

- 아래 변 $\gamma_1(t) = (t, 0)$에서는 $P(\gamma_1(t)) = 0$이므로 적분이 $0$입니다.
- 오른쪽 변 $\gamma_2(t) = (1, t)$와 왼쪽 변 $\gamma_4(t) = (0, 1 - t)$는 첫째 성분이 상수이므로 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)의 (ii)에 의해 적분이 $0$입니다.
- 위 변 $\gamma_3(t) = (1 - t, 1)$에서는 $P(\gamma_3(t)) = -1$, $(\gamma_3)_1'(t) = -1$이므로 적분이 $\int_0^1 (-1)(-1)\,dt = 1$입니다.

따라서 $\int_\Gamma P\,dx = 0 + 0 + 1 + 0 = 1$입니다. 닫힌 곡선열인데도 $0$이 아닙니다. (5)에 의해 같은 둘레를 거꾸로 돌면 $-1$입니다. (7)의 (iii)으로 보면 둘레 위에서 $\lVert (-y, 0) \rVert = |y| \le 1$이고 둘레의 길이는 $4$이므로 $|1| \le 4$입니다.
:::

:::counterexample[ds 의 선적분과 달리 뒤집으면 부호가 바뀐다]
$U = \mathbb{R}^2$이고 $F$가 값이 $e_1 = (1, 0)$인 상수 사상, $\gamma = \sigma_{(0,0),(1,0)}$이라 합시다. $\gamma'(t) = (1, 0)$이므로 $\int_\gamma F = \int_0^1 1\,dt = 1$이고, $\gamma^- = \sigma_{(1,0),(0,0)}$은 $(\gamma^-)'(t) = (-1, 0)$이므로 $\int_{\gamma^-} F = -1$입니다. 반면 $x$에서의 값이 크기 $\lVert F(x) \rVert$인 함수의 [[line-integral-of-a-function|선적분]]은 두 곡선 모두 $\int_0^1 1 \cdot 1\,dt = 1$입니다. 벡터장의 선적분에는 [[line-integral-of-a-function|함수의 선적분]]의 (4) 같은 "뒤집어도 그대로"가 성립하지 않습니다.
:::

## 확인 질문

:::check[$\gamma$와 $\gamma^-$를 이은 곡선열 $(\gamma, \gamma^-)$를 따른 $F$의 선적분은 얼마인가?]
$0$입니다. $\gamma$의 끝점 $\gamma(b)$는 $\gamma^-$의 시작점이므로 $(\gamma, \gamma^-)$는 곡선열이고, (4)와 (5)에 의해 그 선적분은 $\int_\gamma F + \int_{\gamma^-} F = \int_\gamma F - \int_\gamma F = 0$입니다. 이 곡선열의 길이는 $2\ell(\gamma)$이므로 [[line-integral-of-a-function|함수의 선적분]]이었다면 두 배가 되었을 것입니다.
:::

:::check[(7)의 (i)에서 $M$이 음수일 수 있는가?]
없습니다. 상은 공집합이 아니므로(곡선 $\gamma$의 상은 $\gamma(a)$를 품는다) 상의 점 $x$에서 $0 \le \lVert F(x) \rVert \le M$이어야 합니다.
:::
