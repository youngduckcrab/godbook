---
title: 정칙 곡선의 다시 매기기
title_en: Reparametrizations of Regular Curves
aliases: [가역 다시 매기기, 방향을 지키는 다시 매기기, 방향을 뒤집는 다시 매기기, 정칙 곡선의 다시 매기기, invertible reparametrization, orientation-preserving reparametrization, orientation-reversing reparametrization]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "구간 J 에서 구간 I 로 가는 전단사 h 가 k번 연속미분가능하고 도함수가 0 이 되지 않으면 h 를 k번 연속미분가능한 가역 다시 매기기라 하고, h′ 이 양수이면 방향을 지킨다, 음수이면 방향을 뒤집는다고 한다. k번 연속미분가능한 정칙 곡선 γ 를 이런 h 로 다시 매긴 곡선 γ ∘ h 는 다시 k번 연속미분가능한 정칙 곡선이고 상이 같으며, 단위 접벡터는 𝐭_γ ∘ h 이거나 −𝐭_γ ∘ h 이다. 역함수와 합성도 가역 다시 매기기여서 '다시 매긴 곡선이다'는 동치관계의 세 조건을 만족한다. 이계 도함수와 단위 접벡터의 도함수의 식, 닫힌구간에서 벡터 미적분의 끝점을 지키는·맞바꾸는 다시 매기기와 길이와의 관계를 진술한다."
requires: [interval, real-valued-function, function-composition, inverse-function, equivalence-relation, standard-inner-product, norm-in-inner-product-space, chain-rule, derivative-and-monotonicity, curves-and-mean-value-inequality, curve-on-a-closed-interval, reparametrization-of-a-curve, length-of-a-curve, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "1 Definitions, C Parametrized curves, p.12, curves.tex:109–127; 2 Length, D Arc-length parametrization, p.19–20, length-new.tex:216–273"
    checked: original
    note: "출처는 원이나 구간 사이의 연속인 전사 τ 가 모든 점의 역상이 연결일 때 monotone 이라 하고, γ₁ = γ₂ ∘ τ 이면 γ₂ 가 γ₁ 의 reparametrization 이라 한다(p.12). 각주에서 이 관계는 대칭이 아니어서 동치관계가 아니며, 보통은 그것을 품는 가장 작은 동치관계로 넓힌다고 적는다. 이 항목은 다시 매기는 함수를 전단사이고 도함수가 0 이 되지 않는 k번 연속미분가능한 함수로 좁혀, (3)에서 그 관계가 대칭이고 동치관계의 세 조건을 만족함을 증명한다. 출처 2장 D(p.20)는 'We will be interested in the properties of curves that are invariant under reparametrizations' 라고 적는다. '다시 매긴 곡선', '끝점을 지키는', '끝점을 맞바꾸는' 은 벡터 미적분의 곡선의 다시 매기기의 낱말이다."
  - ref: lebl-basic-analysis-2
    loc: "9.2절 Path integrals, 9.2.1소절 Piecewise smooth paths, Example 9.2.4 (p.73), Definition 9.2.5 와 그 뒤 문단 (p.73)"
    checked: original
    note: "출처 Definition 9.2.5 는 매끄러운 경로 γ : [a, b] → ℝⁿ 과, 연속미분가능하고 전단사이며 모든 점에서 h′(t) ≠ 0 인 h : [c, d] → [a, b] 의 합성 γ ∘ h 를 smooth reparametrization 이라 하고, h 가 순증가이면 'preserve orientation', 그렇지 않으면 'reverse orientation' 이라 하며, 다시 매긴 경로의 상이 원래 경로의 상과 같다고 적는다((2)의 (i)의 상에 대한 문장과 같다). 이 항목의 '1번 연속미분가능한 가역 다시 매기기'는 닫힌구간에서 그 h 와 같은 조건이고, (5)가 '방향을 지키는'·'방향을 뒤집는'이 끝점을 지키는 것·맞바꾸는 것과 같다는 것을 보인다. Example 9.2.4(p.73)는 [0, 1] 을 [a, b] 로 보내는 일차함수 t ↦ (1 − t)a + tb 로 그래프 경로를 다시 매기며, (6)의 일차함수 ms + c 와 예 '직선을 두 빠르기로 지나기'의 h(s) = 3s + 1 과 같은 꼴의 다시 매기기이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인. 단원 글의 거짓 문장 하나와 근거 없던 반례 문장을 고치고 출처 Semisolutions 2.12 의 오식을 메모에 적음"
updated: 2026-12-16
---

:::statement
구간과 닫힌구간은 [[interval]]의 것이고, $n$은 자연수이며, $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$를 준다. 합성과 역함수는 [[function-composition|함수의 합성]]과 [[inverse-function|역함수]]의 것이다. 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이고, $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이며, 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 실함수의 $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이다. 다시 매긴 곡선, "끝점을 지키는", "끝점을 맞바꾸는"은 [[reparametrization-of-a-curve|곡선의 다시 매기기]]의 것이고, 길이 $\ell(\gamma)$는 [[length-of-a-curve|곡선의 길이]]의 것이다. 아래에서 $k$는 자연수이다.

**가역 다시 매기기.** $I$, $J$가 구간이고 $h : J \to I$가 함수라 하자. $I \subseteq \mathbb{R}$이므로 $h$는 $J$ 위의 실함수이기도 하다. 다음 셋이 모두 성립할 때 $h$를 $J$에서 $I$로의 **$k$번 연속미분가능한 가역 다시 매기기**($k$ times continuously differentiable invertible reparametrization)라 한다.

- (i) $h$는 전단사이다.
- (ii) $h$를 $J$ 위의 실함수로 본 것이 $k$번 연속미분가능하다.
- (iii) 모든 $s \in J$에서 $h'(s) \ne 0$이다.

모든 $s \in J$에서 $0 < h'(s)$이면 $h$가 **방향을 지킨다**(orientation preserving)고 하고, 모든 $s \in J$에서 $h'(s) < 0$이면 **방향을 뒤집는다**(orientation reversing)고 한다. $\gamma : I \to \mathbb{R}^n$이 곡선이면 곡선 $\gamma \circ h : J \to \mathbb{R}^n$을 $\gamma$를 $h$로 **다시 매긴 곡선**이라 한다.

다음이 성립한다.

1. (방향은 둘 중 하나) $h : J \to I$가 $k$번 연속미분가능한 가역 다시 매기기이면, $h$는 방향을 지키거나 방향을 뒤집고, 둘 다는 아니다. 앞의 경우 $h$는 순증가이고 뒤의 경우 순감소이다. 거꾸로 $J$가 구간이고 $h : J \to \mathbb{R}$가 $k$번 연속미분가능하며 모든 $s \in J$에서 $h'(s) \ne 0$이면, $h(J)$는 구간이고 $h$를 $h : J \to h(J)$로 본 것은 $J$에서 $h(J)$로의 $k$번 연속미분가능한 가역 다시 매기기이다.
2. (다시 매긴 정칙 곡선) $\gamma : I \to \mathbb{R}^n$이 $k$번 연속미분가능한 정칙 곡선이고 $h : J \to I$가 $k$번 연속미분가능한 가역 다시 매기기라 하자.
   - (i) $\gamma \circ h$는 $k$번 연속미분가능한 정칙 곡선이고, $\gamma \circ h$의 상은 $\gamma$의 상과 같다. 모든 $s \in J$에서
     $$
     \begin{aligned}
     &(\gamma \circ h)'(s) = h'(s)\,\gamma'(h(s)), \\
     &\lVert (\gamma \circ h)'(s) \rVert \\
     &\quad = |h'(s)|\,\lVert \gamma'(h(s)) \rVert
     \end{aligned}
     $$
     이다.
   - (ii) $h$가 방향을 지키면 모든 $s \in J$에서 $\mathbf{t}_{\gamma \circ h}(s) = \mathbf{t}_\gamma(h(s))$이고, 방향을 뒤집으면 $\mathbf{t}_{\gamma \circ h}(s) = -\mathbf{t}_\gamma(h(s))$이다.
3. (역함수와 합성, 동치관계)
   - (i) $h : J \to I$가 $k$번 연속미분가능한 가역 다시 매기기이면 역함수 $h^{-1} : I \to J$도 그렇고, 모든 $t \in I$에서 $(h^{-1})'(t) = 1/h'(h^{-1}(t))$이다. $h^{-1}$이 방향을 지키는 것은 정확히 $h$가 방향을 지킬 때이다.
   - (ii) $K$가 구간이고 $g : K \to J$와 $h : J \to I$가 $k$번 연속미분가능한 가역 다시 매기기이면 $h \circ g : K \to I$도 그렇고, 모든 $u \in K$에서 $(h \circ g)'(u) = h'(g(u))\,g'(u)$이다. $h \circ g$가 방향을 지키는 것은 정확히 $g$와 $h$가 둘 다 방향을 지키거나 둘 다 방향을 뒤집을 때이다.
   - (iii) 구간 $I$ 위의 항등함수 $I \to I$는 방향을 지키는 $k$번 연속미분가능한 가역 다시 매기기이다.
   - (iv) 구간 위의 $k$번 연속미분가능한 정칙 곡선 $\gamma$, $\eta$에 대하여 "$\eta$는 $\gamma$를 $k$번 연속미분가능한 가역 다시 매기기로 다시 매긴 곡선이다"라는 관계는 [[equivalence-relation|동치관계]]의 반사성, 대칭성, 추이성을 만족한다. "방향을 지키는 $k$번 연속미분가능한 가역 다시 매기기로"로 바꾸어도 그렇다. 구체적으로 $\eta = \gamma \circ h$이면 $\gamma = \eta \circ h^{-1}$이고, $\eta = \gamma \circ h$, $\zeta = \eta \circ g$이면 $\zeta = \gamma \circ (h \circ g)$이다.
4. (이계 도함수) $2 \le k$이고 $\gamma$, $h$가 (2)와 같다고 하자. 모든 $s \in J$에서
   $$
   \begin{aligned}
   (\gamma \circ h)''(s) &= h''(s)\,\gamma'(h(s)) \\
   &\quad + h'(s)^2\,\gamma''(h(s)), \\
   \mathbf{t}_{\gamma \circ h}'(s) &= |h'(s)|\,\mathbf{t}_\gamma'(h(s))
   \end{aligned}
   $$
   이다. 따라서 모든 $s \in J$에서
   $$
   \frac{\lVert \mathbf{t}_{\gamma \circ h}'(s) \rVert}{\lVert (\gamma \circ h)'(s) \rVert} = \frac{\lVert \mathbf{t}_\gamma'(h(s)) \rVert}{\lVert \gamma'(h(s)) \rVert}
   $$
   이다.
5. (닫힌구간) $a < b$, $c < d$이고 $h : [c, d] \to [a, b]$가 $1$번 연속미분가능한 가역 다시 매기기라 하자.
   - (i) $h$가 방향을 지키는 것은 정확히 $h$가 끝점을 지킬 때, 곧 $h(c) = a$이고 $h(d) = b$일 때이다. $h$가 방향을 뒤집는 것은 정확히 $h$가 끝점을 맞바꿀 때, 곧 $h(c) = b$이고 $h(d) = a$일 때이다.
   - (ii) $\gamma : [a, b] \to \mathbb{R}^n$이 $1$번 연속미분가능한 정칙 곡선이면 $\ell(\gamma \circ h) = \ell(\gamma)$이다.
6. (예) $c$가 실수이고 $m$이 $0$이 아닌 실수일 때, $s$에서의 값이 $ms + c$인 함수 $\mathbb{R} \to \mathbb{R}$는 모든 $k$에서 $k$번 연속미분가능한 가역 다시 매기기이고, $m > 0$이면 방향을 지키며 $m < 0$이면 방향을 뒤집는다. $a < b$이면 $s$에서의 값이 $a + b - s$인 함수 $[a, b] \to [a, b]$는 방향을 뒤집는 가역 다시 매기기이고, $[a, b]$ 위의 곡선 $\gamma$에 대하여 $\gamma$를 이것으로 다시 매긴 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 뒤집은 곡선 $\gamma^-$이다.
:::

:::english
For intervals $I$, $J$, a bijection $h : J \to I$ that is $k$ times continuously differentiable with $h'$ never zero is a **$k$ times continuously differentiable invertible reparametrization**; it **preserves orientation** if $h' > 0$ and **reverses orientation** if $h' < 0$. For a curve $\gamma : I \to \mathbb{R}^n$, $\gamma \circ h$ is the **reparametrized curve**.

1. Every such $h$ either preserves or reverses orientation; conversely a $k$ times continuously differentiable $h$ with $h' \ne 0$ is such a map onto the interval $h(J)$.
2. If $\gamma$ is a $k$ times continuously differentiable regular curve, so is $\gamma \circ h$, with the same image, $(\gamma \circ h)' = h'\,(\gamma' \circ h)$, and $\mathbf{t}_{\gamma \circ h} = \pm \mathbf{t}_\gamma \circ h$ according as $h$ preserves or reverses orientation.
3. Inverses, composites and identities of such maps are again such maps, so "is a reparametrization of" satisfies reflexivity, symmetry and transitivity (also for orientation-preserving ones).
4. For $k \ge 2$: $(\gamma \circ h)'' = h''\,(\gamma' \circ h) + (h')^2\,(\gamma'' \circ h)$ and $\mathbf{t}_{\gamma \circ h}' = |h'|\,(\mathbf{t}_\gamma' \circ h)$; hence $\lVert \mathbf{t}' \rVert / \lVert \gamma' \rVert$ is carried along by $h$.
5. On closed intervals, preserving (reversing) orientation is the same as fixing (swapping) the endpoints, and the length is unchanged.
6. Examples: the maps with value $ms + c$ ($m \ne 0$); the reversal with value $a + b - s$ on $[a, b]$ gives $\gamma^-$.
:::

## 직관

같은 길을 다른 빠르기로, 혹은 반대 방향으로 지나가는 것을 다시 매기기라 합니다. 곡률처럼 길의 모양을 재는 양은 지나가는 빠르기에 따라 달라지면 안 되므로, 어떤 다시 매기기를 허락할지 정해 두어야 합니다. 이 항목은 다시 매기는 함수 $h$가 전단사이고 $h'$이 $0$이 되지 않는 것만 허락합니다. 그러면 거꾸로 돌아가는 $h^{-1}$도 같은 조건을 만족하므로, "다시 매긴 곡선이다"가 양쪽으로 성립합니다((3)). 또 $h'$이 $0$이 되지 않으니 정칙 곡선은 다시 매겨도 정칙 곡선이고, 방향만 지키면 단위 접벡터는 같은 점에서 같은 벡터입니다((2)).

$h'$이 $0$이 되는 곳을 허락하면 이것이 깨집니다. 예를 들어 $t$에서의 값이 $(t, 0)$인 정칙 곡선을 $h(s) = s^3$으로 다시 매기면 $s = 0$에서 도함수가 $0$이 되어 정칙 곡선이 아닙니다.

## 증명

:::idea
도함수가 $0$이 되지 않는 연속미분가능한 함수는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (7)에 의해 부호가 한쪽으로 정해진 순단조함수이고, (8)에 의해 역함수도 같은 차수로 미분가능하다. 나머지는 연쇄 법칙의 계산이다.
:::

:::proof
"규칙 (n)"은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]], "곡선 (n)"은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], "정칙 (n)"은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 번호이다.

**(1).** $1 \le k$이므로 규칙 (1)의 (iii)에 의해 $h$는 연속미분가능하다. 규칙 (7)에 의해 모든 $s$에서 $0 < h'(s)$이거나 모든 $s$에서 $h'(s) < 0$이고, 앞의 경우 순증가, 뒤의 경우 순감소이다. $J$는 구간이라 원소가 있으므로 두 경우가 함께 성립하지 않는다. 거꾸로의 진술도 규칙 (7)에 의해 $h(J)$가 구간이고 $h : J \to h(J)$가 전단사이므로 (i)–(iii)이 성립한다.

**(2).** (i) 곡선 (3)에 의해 $\gamma \circ h$는 $k$번 연속미분가능하고 $(\gamma \circ h)'(s) = h'(s)\,\gamma'(h(s))$이다. [[norm-in-inner-product-space|노름]]의 (3)에 의해 그 노름은 $|h'(s)|\,\lVert \gamma'(h(s)) \rVert$이고, $h'(s) \ne 0$이며 $\gamma'(h(s)) \ne 0_{\mathbb{R}^n}$이므로(노름의 (1)) 양수이다. 따라서 $\gamma \circ h$는 정칙 곡선이다. $h$가 전사이므로 $\gamma(h(J)) = \gamma(I)$이다.

(ii) 정칙 곡선의 단위 접벡터의 정의와 (i)에서
$$
\begin{aligned}
\mathbf{t}_{\gamma \circ h}(s) &= \frac{h'(s)\,\gamma'(h(s))}{|h'(s)|\,\lVert \gamma'(h(s)) \rVert} \\
&= \frac{h'(s)}{|h'(s)|}\,\mathbf{t}_\gamma(h(s))
\end{aligned}
$$
이고, $h'(s)/|h'(s)|$는 $h'(s) > 0$이면 $1$, $h'(s) < 0$이면 $-1$이다.

**(3).** (i) (1)에 의해 $h$는 순단조인 전사이다. 규칙 (8)을 $f = h$에 쓰면 $h^{-1}$을 $I$ 위의 실함수로 본 것은 $k$번 연속미분가능하고 $(h^{-1})' = 1/(h' \circ h^{-1})$이다. 이 값은 $0$이 아니고 $h'$과 부호가 같다. $h^{-1}$은 [[inverse-function|역함수]]로서 전단사이다.

(ii) 전단사의 합성은 전단사이다. 규칙 (5)를 $u = g$, $w = h$에 쓰면 $h \circ g$는 $k$번 연속미분가능하고, [[chain-rule]]의 (2)에 의해 $(h \circ g)'(u) = h'(g(u))\,g'(u)$이다. 두 인수는 $0$이 아니므로 곱도 $0$이 아니고, 곱이 양수인 것은 정확히 두 인수의 부호가 같을 때이다.

(iii) 항등함수는 전단사이고, 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하며 도함수는 값이 $1$인 상수함수이다.

(iv) 반사성은 (iii)과 $\gamma \circ i_I = \gamma$에서, 대칭성은 $\eta = \gamma \circ h$일 때 $\eta \circ h^{-1} = \gamma \circ (h \circ h^{-1}) = \gamma$와 (i)에서, 추이성은 합성의 결합법칙과 (ii)에서 나온다. 방향을 지키는 것만 쓸 때도 (i)–(iii)의 방향에 대한 문장이 같은 논법을 준다.

**(4).** $2 \le k$이면 곡선 (1)의 (ii)에 의해 $\gamma'$은 $k - 1$번 연속미분가능하고, 규칙 (1)의 (ii)에 의해 $h'$도 그렇다. 곡선 (3)을 $\gamma'$과 $h$에 쓰면 곡선 $\gamma' \circ h$는 $1$번 이상 연속미분가능하고 $(\gamma' \circ h)'(s) = h'(s)\,\gamma''(h(s))$이다. $(\gamma \circ h)' = h'\,(\gamma' \circ h)$이므로 곡선 (2)의 (iv)의 곱의 식에 의해
$$
\begin{aligned}
(\gamma \circ h)''(s) &= h''(s)\,\gamma'(h(s)) \\
&\quad + h'(s)\,h'(s)\,\gamma''(h(s))
\end{aligned}
$$
이다. 다음으로 $\varepsilon$을 $h$가 방향을 지키면 $1$, 뒤집으면 $-1$이라 하자. (2)의 (ii)에 의해 $\mathbf{t}_{\gamma \circ h} = \varepsilon\,(\mathbf{t}_\gamma \circ h)$이다. 정칙 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 이상 연속미분가능하므로 곡선 (3)과 곡선 (2)의 (iv)에 의해 $\mathbf{t}_{\gamma \circ h}'(s) = \varepsilon\,h'(s)\,\mathbf{t}_\gamma'(h(s))$이고, $\varepsilon\,h'(s) = |h'(s)|$이다. 마지막 식은 이 식의 노름을 (2)의 (i)의 속력의 식으로 나누어 $|h'(s)|$를 지운 것이다.

**(5).** (i) $h$가 방향을 지키면 순증가이다. $h$가 전사이므로 $a = h(s_1)$, $b = h(s_2)$인 $s_1$, $s_2$가 있다. $c \le s_1$이므로 $h(c) \le a$이고, $h(c) \in [a, b]$이므로 $h(c) = a$이다. 같은 방법으로 $h(d) = b$이다. 방향을 뒤집으면 순감소이고 같은 논법으로 $h(c) = b$, $h(d) = a$이다. 거꾸로 $h$가 끝점을 지키면 $h(c) = a < b = h(d)$이므로 $h$는 순감소가 아니고, (1)에 의해 방향을 지킨다. 끝점을 맞바꾸면 같은 방법으로 방향을 뒤집는다.

(ii) 정칙 (1)의 (iv)에 의해 $\gamma$는 벡터 미적분의 뜻으로 연속미분가능한 곡선이고, (i)에 의해 $h$는 끝점을 지키며 모든 점에서 $0 \le h'$이거나 끝점을 맞바꾸며 모든 점에서 $h' \le 0$이다. [[length-of-a-curve|곡선의 길이]]의 (5)의 (ii)에 의해 $\ell(\gamma \circ h) = \ell(\gamma)$이다.

**(6).** $m \ne 0$이면 $s$에서의 값이 $ms + c$인 함수는 규칙 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고 도함수는 값이 $m$인 상수함수이며, 역함수는 $t$에서의 값이 $(t - c)/m$인 함수이므로 전단사이다. $a + b - s$는 $m = -1$, $c = a + b$인 경우이고 $[a, b]$를 $[a, b]$로 보내므로 그 제한은 $[a, b]$에서 $[a, b]$로의 전단사이며(역함수가 자기 자신), 규칙 (1)의 (v)에 의해 차수도 그대로이다. 뒤집은 곡선 $\gamma^-$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]에서 $t$에서의 값이 $\gamma(a + b - t)$인 곡선이다. $\blacksquare$
:::

## 예시와 반례

:::example[직선을 두 빠르기로 지나기]
$\gamma(t) = (t, 2t)$로 정한 $\gamma : \mathbb{R} \to \mathbb{R}^2$와 $h(s) = 3s + 1$로 정한 $h : \mathbb{R} \to \mathbb{R}$에서 $(\gamma \circ h)(s) = (3s + 1, 6s + 2)$이다. $(\gamma \circ h)'(s) = (3, 6) = 3\,\gamma'(h(s))$이고 속력은 $3\sqrt{5}$로 $\gamma$의 속력 $\sqrt{5}$의 $3$배이다. 단위 접벡터는 둘 다 $(1, 2)/\sqrt{5}$이다. $h(s) = -s$로 다시 매기면 단위 접벡터는 $-(1, 2)/\sqrt{5}$가 된다.
:::

:::counterexample[도함수가 $0$이 되는 전단사로 다시 매기기]
$h(s) = s^3$으로 정한 $h : \mathbb{R} \to \mathbb{R}$는 전단사이고 모든 $k$에서 $k$번 연속미분가능하지만 $h'(0) = 0$이므로 가역 다시 매기기가 아니다. 정칙 곡선 $\gamma(t) = (t, 0)$을 $h$로 다시 매긴 곡선 $(s^3, 0)$은 $s = 0$에서 도함수가 $0$이라 정칙 곡선이 아니다. 거꾸로 이 곡선을 $\gamma$로 되돌리는 함수 $t$에서의 값이 $t^{1/3}$(음수 $t$에서는 $-|t|^{1/3}$)인 함수는 $0$에서 미분가능하지 않다.
:::

## 확인 질문

:::check[방향을 뒤집는 가역 다시 매기기 둘을 합성하면?]
(3)의 (ii)에 의해 합성의 도함수는 음수 두 개의 곱이므로 양수이고, 합성은 방향을 지킨다. 그래서 단위 접벡터는 (2)의 (ii)에 의해 원래 곡선의 것으로 돌아온다.
:::

:::check[(4)의 마지막 식에서 방향을 뒤집어도 등식이 성립하는가?]
성립한다. $\mathbf{t}_{\gamma \circ h}'(s) = |h'(s)|\,\mathbf{t}_\gamma'(h(s))$의 계수 $|h'(s)|$는 방향과 무관하게 양수이고, 속력도 $|h'(s)|$배가 되므로 비는 같다.
:::
