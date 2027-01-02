---
title: 고전적 해와 약한 해
title_en: Classical Solutions and Weak Solutions
aliases: [고전적 해는 약한 해이다, 매끄러운 약한 해, 구간에서의 약한 해, classical solution, classical solutions are weak solutions]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35D30", "34B05"]
level: undergrad
summary: "폐포까지 연속이고 안에서 두 번 연속미분가능한 해는, 오른쪽이 제곱적분가능하면 경계가 어떤 모양이어도 약한 해이다. 거꾸로 두 번 연속미분가능한 함수가 주는 약한 해는 모든 점에서 방정식을 만족한다. 구간에서는 오른쪽이 연속인 약한 해가 늘 고전적 해이다."
requires: [weak-solution-of-the-dirichlet-problem, inhomogeneous-boundary-values-in-h1, vector-fields-and-forms, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, weak-derivatives-of-classical-functions, chain-rule-in-h1, lipschitz-functions-of-l2-elements, vanishing-boundary-values-criterion, sobolev-functions-on-an-interval, smooth-bump-functions, interior-and-closure, boundary, logarithmic-cutoffs-at-a-point, restriction-and-zero-extension-in-l2]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Introduction to Variational Methods 절, 구간의 보기 (elliptic.tex:53–259)와 스텀–리우빌 방정식의 보기 (elliptic.tex:261–393), Dirichlet Problem 절, 약한 꼴에서 고전적 해를 얻는 문단 (elliptic.tex:608–638), Existence and Uniqueness of Solutions 절, 경계값이 g 인 보기의 첫 부분 (elliptic.tex:2362–2411)"
    checked: original
    note: "출처는 폐포까지 두 번 연속미분가능한 함수에서 부분적분으로 고전적 해가 약한 해임을 보이고, 거꾸로는 시험함수의 조밀성으로 보인다. 구간에서는 정칙성 정리를 인용해 약한 해가 고전적 해임을 얻는다. 스텀–리우빌 방정식의 보기는 (3)에서 γ 가 연속미분가능하고 두 끝의 값이 0 인 경우에 해당한다. 이 항목의 (1)은 폐포까지의 미분가능성 대신 폐포까지의 연속성과 오른쪽의 제곱적분가능성만 가정하며, 이 가정에서의 증명은 잘라낸 함수를 시험함수로 쓰는 다른 방법이다. (3)은 정칙성 정리 없이 약한 도함수의 적분으로 증명한다."
  - ref: clason-finite-element-methods
    loc: "1.1 Variational form of elliptic PDEs (pp.3–4)"
    checked: original
    note: "구간의 경계값 문제에서 해가 약한 꼴을 만족하는 것을 부분적분으로 보이고, 두 번 연속미분가능한 약한 해가 원래의 문제를 만족한다는 것을 증명 없이 적는다. 불연속인 f 에서는 약한 해의 이계도함수가 불연속이어서 원래의 문제의 해가 아닐 수 있다고도 적으며, 예시 '오른쪽이 뛰는 경우'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다. 계수의 조건, "약한 꼴로 만족한다", 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], 경계값이 $g$라는 말은 [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]의 것이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다.

(1)과 (2)에서 $(A, c_0)$은 $\Omega$에서 상수 $c$, $C$로 계수의 조건을 만족하고, $A$의 성분은 연속미분가능하며 $c_0$은 연속이라 하자. 두 번 연속미분가능한 $u : \Omega \to \mathbb{R}$에 대하여
$$
Lu = -\operatorname{div}(A\operatorname{grad} u) + c_0u
$$
로 쓴다. $Lu$는 연속함수 $\Omega \to \mathbb{R}$이다. $A$가 단위행렬이고 $c_0 = 0$이면 $Lu = -\operatorname{lap} u$이다.

1. (고전적 해는 약한 해이다) $\Omega$가 유계라 하자. $u, g : \overline{\Omega} \to \mathbb{R}$가 연속이고, $\Omega$에서 $u$는 두 번 연속미분가능하며 $g$는 연속미분가능하고, 모든 $j$에서 $\partial_jg \in \mathcal{R}^2(\Omega)$이며, $\partial\Omega$의 모든 점에서 $u = g$라 하자. $Lu \in \mathcal{R}^2(\Omega)$이면 모든 $j$에서 $\partial_ju \in \mathcal{R}^2(\Omega)$이고, $J_\Omega u$는
   $$
   -\operatorname{div}(A\operatorname{grad} u) + c_0u = J_\Omega(Lu)
   $$
   의 경계값이 $J_\Omega g$인 약한 해이다. 특히 $\partial\Omega$에서 $u = 0$이고 $\operatorname{lap} u \in \mathcal{R}^2(\Omega)$이면, $J_\Omega u$는 $f = J_\Omega(-\operatorname{lap} u)$인 $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해이다. $\partial\Omega$에 관한 가정은 없다.
2. (매끄러운 약한 해는 방정식을 만족한다) $u : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 $u \in \mathcal{R}^2(\Omega)$, $J_\Omega u \in \mathbf{H}^1(\Omega)$이며, $f_0 \in \mathcal{R}^2(\Omega)$가 연속이라 하자. $J_\Omega u$가 $f = J_\Omega f_0$, $F = 0$인 방정식을 $\Omega$에서 약한 꼴로 만족하는 것은 정확히 $\Omega$의 모든 점에서 $Lu = f_0$일 때이다. $\Omega$는 유계가 아니어도 된다.
3. (구간) $a < b$이고 $\Omega = (a, b)$라 하자. $\gamma, c_0, f_0 : [a, b] \to \mathbb{R}$가 연속이고 $\gamma$의 값은 모두 양수, $c_0$의 값은 모두 $0$ 이상이라 하자. $u \in \mathbf{H}^1(\Omega)$가 $A = \gamma$, $f = J_\Omega f_0$, $F = 0$인 방정식을 약한 꼴로 만족하면, $u$를 주는 연속함수 $f_u : [a, b] \to \mathbb{R}$([[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2))와 $\gamma f_u'$은 $[a, b]$에서 연속미분가능하고 $[a, b]$의 모든 점에서
   $$
   -(\gamma f_u')' + c_0f_u = f_0
   $$
   이다. $\gamma$가 연속미분가능하면 $f_u$는 두 번 연속미분가능하다.
4. (경계의 항이 없는 부분적분) $G : \Omega \to \mathbb{R}^n$이 연속미분가능하고 $\varphi \in C_c^1(\Omega)$이면
   $$
   \int_\Omega \varphi\operatorname{div} G = -\int_\Omega \langle \operatorname{grad} \varphi, G \rangle
   $$
   이다. $G$는 유계가 아니어도 되고 $\Omega$도 유계가 아니어도 된다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The set $\mathcal{R}^2(\Omega)$, the map $J_\Omega$ and the space $\mathbf{H}^1(\Omega)$ are as in their entries, and $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$ are the gradient, the divergence and the Laplacian. The condition on the coefficients, the phrase "satisfies in the weak form" and weak solutions are as in the entry on weak solutions of the Dirichlet problem, and having boundary value $g$ is as in the entry on nonzero boundary values. $\overline{\Omega}$ is the closure and $\partial\Omega$ the boundary.

In (1) and (2) let $(A, c_0)$ satisfy the condition on the coefficients in $\Omega$ with constants $c$, $C$, let the entries of $A$ be continuously differentiable and let $c_0$ be continuous. For a twice continuously differentiable $u : \Omega \to \mathbb{R}$ write
$$
Lu = -\operatorname{div}(A\operatorname{grad} u) + c_0u .
$$
This is a continuous function $\Omega \to \mathbb{R}$. If $A$ is the identity matrix and $c_0 = 0$, then $Lu = -\operatorname{lap} u$.

1. (Classical solutions are weak solutions) Let $\Omega$ be bounded. Let $u, g : \overline{\Omega} \to \mathbb{R}$ be continuous, let $u$ be twice continuously differentiable and $g$ continuously differentiable in $\Omega$, let $\partial_jg \in \mathcal{R}^2(\Omega)$ for all $j$, and let $u = g$ at every point of $\partial\Omega$. If $Lu \in \mathcal{R}^2(\Omega)$, then $\partial_ju \in \mathcal{R}^2(\Omega)$ for all $j$, and $J_\Omega u$ is the weak solution of
   $$
   -\operatorname{div}(A\operatorname{grad} u) + c_0u = J_\Omega(Lu)
   $$
   with boundary value $J_\Omega g$. In particular, if $u = 0$ on $\partial\Omega$ and $\operatorname{lap} u \in \mathcal{R}^2(\Omega)$, then $J_\Omega u$ is the weak solution of the Dirichlet problem for $-\operatorname{lap} u = f$ with $f = J_\Omega(-\operatorname{lap} u)$. Nothing is assumed about $\partial\Omega$.
2. (Smooth weak solutions satisfy the equation) Let $u : \Omega \to \mathbb{R}$ be twice continuously differentiable with $u \in \mathcal{R}^2(\Omega)$ and $J_\Omega u \in \mathbf{H}^1(\Omega)$, and let $f_0 \in \mathcal{R}^2(\Omega)$ be continuous. Then $J_\Omega u$ satisfies the equation with $f = J_\Omega f_0$, $F = 0$ in the weak form in $\Omega$ exactly when $Lu = f_0$ at every point of $\Omega$. Here $\Omega$ need not be bounded.
3. (Intervals) Let $a < b$ and $\Omega = (a, b)$. Let $\gamma, c_0, f_0 : [a, b] \to \mathbb{R}$ be continuous, with all values of $\gamma$ positive and all values of $c_0$ at least $0$. If $u \in \mathbf{H}^1(\Omega)$ satisfies the equation with $A = \gamma$, $f = J_\Omega f_0$, $F = 0$ in the weak form, then the continuous function $f_u : [a, b] \to \mathbb{R}$ that gives $u$ (part (2) of the entry on Sobolev functions on an interval) and $\gamma f_u'$ are continuously differentiable on $[a, b]$, and at every point of $[a, b]$
   $$
   -(\gamma f_u')' + c_0f_u = f_0 .
   $$
   If $\gamma$ is continuously differentiable, then $f_u$ is twice continuously differentiable.
4. (Integration by parts without boundary terms) If $G : \Omega \to \mathbb{R}^n$ is continuously differentiable and $\varphi \in C_c^1(\Omega)$, then
   $$
   \int_\Omega \varphi\operatorname{div} G = -\int_\Omega \langle \operatorname{grad} \varphi, G \rangle .
   $$
   Neither $G$ nor $\Omega$ need be bounded.
:::

## 직관

약한 해라는 말이 쓸모 있으려면 이미 알던 해를 잃지 않아야 합니다. (1)은 그것을 보장합니다. 보통의 해가 있으면 그것이 약한 해이고, 약한 해는 하나뿐이므로 둘은 같습니다. (2)는 반대 방향입니다. 약한 해가 충분히 매끄러운 함수에서 왔다면 시험함수를 벗겨 내고 점마다의 방정식으로 돌아올 수 있습니다.

(1)에서 조심할 것은 기울기입니다. $u$가 경계까지 연속이어도 기울기는 경계 가까이에서 얼마든지 커질 수 있습니다. 그래서 기울기가 제곱적분가능하다는 것부터 보여야 합니다. 방정식에 $u - g$를 곱해 적분하면 기울기의 크기가 오른쪽의 크기로 눌리는데, $u - g$는 시험함수가 아닙니다. 대신 $0$에 가까운 값을 깎아 낸 함수를 곱합니다. $u - g$가 경계에서 $0$이므로 깎아 낸 함수는 경계 근처에서 완전히 $0$입니다.

약한 해가 언제 매끄러운지는 이 항목이 답하지 않습니다. 구간에서는 (3)이 답합니다. 변수가 하나이면 $\gamma$를 곱한 도함수의 도함수가 방정식에 그대로 적혀 있기 때문입니다.

## 증명

:::idea
시험함수를 곱한 발산의 적분은 부분적분으로 기울기의 적분이 된다. (1)에서는 $\theta_\delta(u - g)$를 시험함수로 써서 기울기의 어림을 $\delta$에 무관하게 얻고 $\delta \to 0$으로 보낸다. (2)에서는 연속함수를 시험함수와의 적분으로 판정한다. (3)에서는 $\gamma$를 곱한 약한 도함수가 다시 약한 도함수를 갖는다는 것을 방정식에서 읽는다.
:::

:::hint
$\theta_\delta' = g_\delta^2$은 $0$과 $1$ 사이의 값을 가지므로 $(\theta_\delta')^2 \le \theta_\delta'$이다.
:::

:::hint
$0$ 이상인 실수 $X$, $p$, $q$가 $X^2 \le p + qX$를 만족하면 $X \le q + \sqrt{p}$이다.
:::

:::hint
(3)에서 $w = \mathsf{M}_\gamma\mathsf{D}u$의 약한 도함수는 무엇인가?
:::

:::proof
**(4).** $h = \varphi G_j$라 하면 $h \in C_c^1(\Omega)$이고 $\partial_jh = \varphi\,\partial_jG_j + (\partial_j\varphi)G_j$이므로, $h \in C_c^1(\Omega)$일 때 $\int_\Omega \partial_jh = 0$임을 보이면 된다. $h$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $K$를 품는 어떤 열린집합에서 $1$인 $\chi \in C_c^\infty(\Omega)$가 있다. $K$에서 $\partial_j\chi = 0$이고 $K$ 밖에서 $h = 0$, $\partial_jh = 0$이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해
$$
\int_\Omega \partial_jh = \int_\Omega \chi\,\partial_jh = -\int_\Omega h\,\partial_j\chi = 0
$$
이다.

**방정식에 시험함수 곱하기.** (1)과 (2)의 $u$에 대하여 $G = A\operatorname{grad} u$는 연속미분가능하므로 (4)에 의해 모든 $\varphi \in C_c^1(\Omega)$에서
$$
\begin{aligned}
&\int_\Omega \langle \operatorname{grad} \varphi, A\operatorname{grad} u \rangle + \int_\Omega \varphi c_0u \\
&\quad = \int_\Omega \varphi\,Lu
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

**(1).** $w = u - g$라 하자. $w$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이며 $\Omega$에서 연속미분가능하다. $\delta > 0$이면 $\{x \in \overline{\Omega} : |w(x)| \ge \delta\}$는 콤팩트 집합 $\overline{\Omega}$의 닫힌 부분집합이고 $\partial\Omega$와 만나지 않으므로 $\Omega$에 포함되는 콤팩트 집합이다. [[chain-rule-in-h1|약한 도함수의 연쇄법칙]]의 (4)의 (iii)에 의해 $v = \theta_\delta \circ w$는 $C_c^1(\Omega)$의 원소이고, $\operatorname{grad} v = \theta_\delta'(w)\operatorname{grad} w$이며 $|v| \le |w|$이다.
$$
X = \Bigl(\int_\Omega \theta_\delta'(w)\lVert \operatorname{grad} w \rVert^2\Bigr)^{1/2}
$$
로 쓰자. 적분하는 함수는 $C_c(\Omega)$의 원소이다. $0 \le \theta_\delta' \le 1$이므로 $\int_\Omega \lVert \operatorname{grad} v \rVert^2 \le X^2$이다.

$\overline{\Omega}$는 콤팩트이므로 $u$, $g$, $w$는 유계이고, $\Omega$가 유계이므로 $u, g, w \in \mathcal{R}^2(\Omega)$이다. $c_0$은 유계이므로 $h = Lu - c_0u \in \mathcal{R}^2(\Omega)$이다. (가)에 $\varphi = v$를 넣고 $\operatorname{grad} u = \operatorname{grad} w + \operatorname{grad} g$를 쓰면, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
cX^2 &\le \int_\Omega \langle \operatorname{grad} v, A\operatorname{grad} w \rangle \\
&= \int_\Omega vh - \int_\Omega \langle \operatorname{grad} v, A\operatorname{grad} g \rangle \\
&\le \lVert w \rVert_\Omega\lVert h \rVert_\Omega + CX\Gamma
\end{aligned}
$$
이다. 여기서 $\Gamma = \bigl(\int_\Omega \lVert \operatorname{grad} g \rVert^2\bigr)^{1/2}$이다. 계수의 부등식은 무시할 수 있는 집합 밖에서 성립하므로 적분의 비교는 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iv)로 한다. 따라서 $X \le \frac{C\Gamma}{c} + \bigl(\frac{1}{c}\lVert w \rVert_\Omega\lVert h \rVert_\Omega\bigr)^{1/2}$이다. 오른쪽을 $X_0$이라 하면 $X_0$은 $\delta$에 의존하지 않는다.

그러므로 모든 $\delta > 0$과 $j$에서 $\lVert \mathsf{D}_j(J_\Omega(\theta_\delta \circ w)) \rVert \le X_0$이다. $\delta = \frac{1}{m}$으로 두고 $m$을 크게 하면 $J_\Omega(\theta_\delta \circ w) = \theta_\delta(J_\Omega w)$는 약한 도함수의 연쇄법칙의 (4)의 (ii)에 의해 $(J_\Omega w)^+$로 수렴한다. [[weak-derivative|약한 도함수]]의 (4)의 (iii)에 의해 $(J_\Omega w)^+ \in \mathbf{H}^1(\Omega)$이다. $u$, $g$를 $-u$, $-g$로 바꾸면 $w$는 $-w$가 되고 $Lu$는 $-Lu$가 되므로 $(J_\Omega w)^- \in \mathbf{H}^1(\Omega)$이다. [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]의 (3)에 의해 $J_\Omega w$는 둘의 차이므로 $\mathbf{H}^1(\Omega)$의 원소이고, [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (1)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이다.

$g$와 $\partial_jg$가 $\mathcal{R}^2(\Omega)$의 원소이므로 이미 아는 함수의 약한 도함수의 (1)의 (i)에 의해 $J_\Omega g \in \mathbf{H}^1(\Omega)$이고, $J_\Omega u = J_\Omega w + J_\Omega g \in \mathbf{H}^1(\Omega)$이다. 그 항목의 (1)의 (ii)에 의해 $\partial_ju \in \mathcal{R}^2(\Omega)$이고 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이다. 이제 (가)는 모든 $\varphi \in C_c^1(\Omega)$에서 $v = J_\Omega\varphi$가 약한 꼴의 등식을 $f = J_\Omega(Lu)$, $F = 0$으로 만족한다는 말이다.

**(2).** 이미 아는 함수의 약한 도함수의 (1)의 (ii)에 의해 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이다. (가)에 의해 $J_\Omega u$가 방정식을 약한 꼴로 만족하는 것은 정확히 모든 $\varphi \in C_c^1(\Omega)$에서 $\int_\Omega \varphi(Lu - f_0) = 0$일 때이다. $Lu = f_0$이면 이것이 성립한다. 거꾸로 이것이 성립하는데 $r = Lu - f_0$이 어떤 점 $p \in \Omega$에서 $0$이 아니라고 하자. 부호를 바꾸어 $r(p) > 0$이라 해도 된다. $r$이 연속이므로 $B(p, s) \subseteq \Omega$이고 거기서 $r > 0$인 $s > 0$이 있다. 매끄러운 범프 함수와 유한 단위분할의 (2)의 $C(p, \frac{s}{4})$와 $B(p, \frac{s}{2})$의 범프 함수를 $\varphi$라 하면 $\varphi r$은 연속이고 $0$ 이상이며 $p$에서 양수인데 적분이 $0$이다. 이것은 열린집합 위의 적분의 (7)의 (i)에 어긋난다.

**(3).** $\gamma$는 $[a, b]$에서 양의 최솟값과 최댓값을 가지므로 계수의 조건이 성립한다. $w = \mathsf{M}_\gamma\mathsf{D}u \in \mathbf{L}^2(\Omega)$라 하자. $\varphi \in C_c^1(\Omega)$이면 방정식에서
$$
\begin{aligned}
&\langle w, J_\Omega(\varphi') \rangle \\
&\quad = \langle J_\Omega\varphi, J_\Omega f_0 - \mathsf{M}_{c_0}u \rangle \\
&\quad = -\langle J_\Omega(c_0f_u - f_0), J_\Omega\varphi \rangle
\end{aligned}
$$
이다. 곧 $w \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}w = J_\Omega(c_0f_u - f_0)$이다. $c_0f_u - f_0$은 $[a, b]$에서 연속이므로 구간 위의 소볼레프 공간의 (5)에 의해 $w = J_\Omega k$인 연속미분가능한 $k : [a, b] \to \mathbb{R}$가 있고 $k' = c_0f_u - f_0$이다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (1)에 의해 $\mathsf{D}u = \mathsf{M}_{1/\gamma}w = J_\Omega(k/\gamma)$이고 $k/\gamma$는 연속이므로, 다시 (5)에 의해 $f_u$는 연속미분가능하고 $f_u' = k/\gamma$이다. 따라서 $\gamma f_u' = k$는 연속미분가능하고 $-(\gamma f_u')' = -k' = f_0 - c_0f_u$이다. $\gamma$가 연속미분가능하면 $f_u' = k/\gamma$도 그렇다.
:::

## 예시와 반례

:::example[공에서의 해]
$\Omega = B(0, R) \subseteq \mathbb{R}^n$이고 $u(x) = \frac{1}{2n}(R^2 - \lVert x \rVert^2)$이라 합시다. $u$는 닫힌 공에서 연속이고 구면에서 $0$이며 $-\operatorname{lap} u = 1$입니다. (1)에 의해 $J_\Omega u$는 $f = J_\Omega1$인 디리클레 문제의 약한 해입니다.
:::

:::example[오른쪽이 뛰는 경우]
$\Omega = (0, 2)$이고 $f$가 $(0, 1)$의 지시함수가 주는 원소라 합시다. $0 \le x \le 1$에서 $w(x) = \frac{3}{4}x - \frac{1}{2}x^2$, $1 \le x \le 2$에서 $w(x) = \frac{1}{4}(2 - x)$로 정하면 $w$는 연속미분가능하고($w(1) = \frac{1}{4}$, $w'(1) = -\frac{1}{4}$) 두 끝에서 $0$입니다. $J_\Omega w$가 $-\operatorname{lap} u = f$의 약한 해입니다. $w'$은 연속이고 $x = 1$ 밖에서 미분가능하며 그 도함수에 $-1$을 곱하면 $f$를 주는 함수이기 때문입니다([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i)). $w$는 $x = 1$에서 두 번 미분할 수 없습니다. (3)에서 $f_0$이 연속이라는 가정을 빼면 결론이 깨집니다.
:::

:::counterexample[오른쪽이 제곱적분가능하지 않은 경우]
$\Omega = (0, 1)$이고 $u(x) = \sqrt{x} - x$라 합시다. $u$는 $[0, 1]$에서 연속이고 두 끝에서 $0$이며 $(0, 1)$에서 두 번 연속미분가능합니다. 그러나 $u'(x) = \frac{1}{2\sqrt{x}} - 1$의 제곱은 $0$ 가까이에서 적분이 수렴하지 않으므로 $J_\Omega u$는 $\mathbf{H}^1(\Omega)$의 원소가 아닙니다. 이때 $-u''(x) = \frac{1}{4}x^{-3/2}$은 $\mathcal{R}^2(\Omega)$의 원소가 아닙니다. (1)에서 $Lu \in \mathcal{R}^2(\Omega)$라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 경계에 매끄럽다는 가정이 없어도 되는 까닭은 무엇인가?]
경계 위의 적분을 쓰지 않기 때문입니다. 시험함수 $\theta_\delta(u - g)$는 경계 근처에서 $0$이므로 부분적분에 경계의 항이 나오지 않습니다.
:::

:::check[$u \in C^2(\Omega)$이고 $J_\Omega u$가 $\mathbf{H}^1_0(\Omega)$에 드는 약한 해이면, 경계의 모든 점에서 $u$의 극한이 $0$인가?]
(2)는 그렇다고 말하지 않고, 실제로 아닐 수 있습니다. $\Omega = B(0, 1) - \{0\} \subseteq \mathbb{R}^2$이고 $u(x) = \frac{1}{4}(1 - \lVert x \rVert^2)$이라 합시다. [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $J_\Omega u \in \mathbf{H}^1_0(\Omega)$이고 $-\operatorname{lap} u = 1$이므로 $J_\Omega u$는 약한 해이지만, 경계의 점 $0$에서 $u$의 극한은 $\frac{1}{4}$입니다.
:::

:::check[(3)에서 $u \in \mathbf{H}^1_0(\Omega)$이면 무엇을 더 아는가?]
경계에서 0 인 연속함수의 (3)에 의해 $f_u(a) = f_u(b) = 0$입니다. 그래서 $f_u$는 두 끝에서 $0$인 경계값 문제의 보통의 해입니다.
:::
