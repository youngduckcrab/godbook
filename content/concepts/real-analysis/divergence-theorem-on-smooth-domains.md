---
title: 매끄러운 영역의 발산 정리와 그린 항등식
title_en: The Divergence Theorem and Green's Identities on Smooth Domains
aliases: [매끄러운 경계의 발산 정리, 그린 항등식, 그린 첫째 항등식, 그린 둘째 항등식, 일반 영역의 부분적분, 바깥쪽 법선도함수, Green's identities, Green's first identity, Green's second identity, divergence theorem on a smooth domain, normal derivative]
kind: theorem
field: real-analysis
msc: ["26B20", "35J05"]
level: grad
summary: "경계가 매끄러운 유계 열린집합에서 경계까지 연속이고 안쪽에서 연속미분가능한 벡터장의 발산의 적분이 경계를 나가는 양과 같음을 증명한다. 벡터장의 도함수는 경계까지 연속이 아니어도 되고 발산이 절대적분가능하기만 하면 된다. 부분적분, 그린의 두 항등식, 법선도함수를 차분몫의 극한으로 읽는 식, 경계값의 제곱의 적분을 안쪽의 적분으로 누르는 부등식을 얻는다."
requires: [surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, vector-fields-and-forms, integral-on-an-open-set, classical-and-weak-solutions, square-integrable-functions-on-an-open-set, smooth-bump-functions, smooth-map-on-a-subset, interior-and-closure, heine-borel-in-rn, mean-value-theorem, chain-rule-along-a-curve, harmonic-function-in-rn, volume-of-the-n-ball]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Harmonic Functions, Proposition (Green's Identities) 와 그 뒤의 Remark 와 증명, laplace.tex:68–117"
    checked: original
    note: "(3)과 (4)에 해당하는 두 항등식을 경계가 적어도 C² 인 열린집합과, 안쪽에서 C² 이고 경계까지 C¹ 인 함수에 대하여 적는다. 경계까지 C^k 라는 말을 편도함수가 폐포까지 연속으로 늘어나는 것으로 정하는 점이 이 항목의 C¹(Ω̄) 와 같다(88–92행). 발산 정리는 안쪽에서 C¹ 이고 경계까지 연속인 벡터장에 대하여 인용하고, 벡터장 v grad u 에 써서 항등식을 얻는 길이 같다. 이 항목은 발산의 절대적분가능성을 가정에 적고 발산 정리도 증명한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, Theorem 1.3 (Integration by parts) 과 그 뒤의 문단 (p.4)"
    checked: original
    note: "(2)의 부분적분을 유계 C¹ 영역에서 증명 없이 적고, 발산 정리와 그린의 첫째 항등식이 곧바로 나온다고 적는다. 이 항목은 경계를 C^∞ 로 좁히고, 거꾸로 발산 정리에서 부분적분을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 유계 열린집합이고 $\nu$는 바깥쪽 단위법벡터이다([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]). 경계 위의 적분 $\int_{\partial\Omega} h\,d\sigma$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]], 절대적분가능과 $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]], $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**경계까지 연속미분가능한 함수.** 연속함수 $u : \overline{\Omega} \to \mathbb{R}$가 $\Omega$에서 연속미분가능하고 모든 편도함수 $\partial_ju : \Omega \to \mathbb{R}$가 $\overline{\Omega}$ 위의 연속함수로 늘어날 때 $u \in C^1(\overline{\Omega})$로 쓴다. 늘인 함수는 하나뿐이고 그것도 $\partial_ju$로, 늘인 것들을 모은 벡터장도 $\operatorname{grad} u$로 쓴다. $u$가 $\overline{\Omega}$ 밖까지 늘어난다고는 가정하지 않는다. $p \in \partial\Omega$에서
$$
\partial_\nu u(p) = \langle \operatorname{grad} u(p), \nu(p) \rangle
$$
를 $u$의 **바깥쪽 법선도함수**(outward normal derivative)라 한다. $\partial_\nu u$는 $\partial\Omega$ 위의 연속함수이다. $\Omega$에서 두 번 연속미분가능한 함수 전체를 $C^2(\Omega)$로 쓴다.

다음이 성립한다.

1. (**발산 정리**) $X : \overline{\Omega} \to \mathbb{R}^n$이 연속이고 $\Omega$에서 연속미분가능하며, $\operatorname{div} X$가 $\Omega$에서 절대적분가능하거나 $\Omega$의 모든 점에서 $\operatorname{div} X \ge 0$이거나 $\Omega$의 모든 점에서 $\operatorname{div} X \le 0$이라 하자. 그러면 $\operatorname{div} X$는 $\Omega$에서 절대적분가능하고
   $$
   \int_\Omega \operatorname{div} X = \int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma
   $$
   이다.
2. (부분적분) $u, v \in C^1(\overline{\Omega})$이고 $1 \le j \le n$이면
   $$
   \int_\Omega u\,\partial_jv = \int_{\partial\Omega} uv\,\nu_j\,d\sigma - \int_\Omega v\,\partial_ju
   $$
   이다.
3. (**그린의 첫째 항등식**) $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이고 $\operatorname{lap} u$가 $\Omega$에서 절대적분가능하며 $v \in C^1(\overline{\Omega})$이면
   $$
   \begin{aligned}
   &\int_\Omega \bigl(v\operatorname{lap} u + \langle \operatorname{grad} v, \operatorname{grad} u \rangle\bigr) \\
   &\quad = \int_{\partial\Omega} v\,\partial_\nu u\,d\sigma
   \end{aligned}
   $$
   이다. $\Omega$에서 $\operatorname{lap} u \ge 0$이거나 $\Omega$에서 $\operatorname{lap} u \le 0$이면 $\operatorname{lap} u$는 저절로 절대적분가능하다.
4. (**그린의 둘째 항등식**) $u$와 $v$가 모두 (3)의 $u$의 조건을 만족하면
   $$
   \begin{aligned}
   &\int_\Omega \bigl(v\operatorname{lap} u - u\operatorname{lap} v\bigr) \\
   &\quad = \int_{\partial\Omega} \bigl(v\,\partial_\nu u - u\,\partial_\nu v\bigr)\,d\sigma
   \end{aligned}
   $$
   이다. 특히 (3)의 $u$에서
   $$
   \int_\Omega \operatorname{lap} u = \int_{\partial\Omega} \partial_\nu u\,d\sigma
   $$
   이다.
5. (법선도함수의 뜻) $u \in C^1(\overline{\Omega})$이고 $p \in \partial\Omega$이면 충분히 작은 모든 $t > 0$에서 $p - t\nu(p) \in \Omega$이고
   $$
   \partial_\nu u(p) = \lim_{t \to 0+} \frac{u(p) - u(p - t\nu(p))}{t}
   $$
   이다.
6. (경계값의 크기) $\Omega$만으로 정해지는 실수 $C \ge 0$이 있어 모든 $u \in C^1(\overline{\Omega})$에서
   $$
   \int_{\partial\Omega} u^2\,d\sigma \le C\int_\Omega \bigl(u^2 + |u|\,\lVert \operatorname{grad} u \rVert\bigr)
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary and outward unit normal $\nu$. The surface integral $\int_{\partial\Omega} h\,d\sigma$ is the one defined for continuous functions on a smooth boundary, and $\int_\Omega$ is the integral over an open set.

**Functions continuously differentiable up to the boundary.** We write $u \in C^1(\overline{\Omega})$ if $u : \overline{\Omega} \to \mathbb{R}$ is continuous, $u$ is continuously differentiable in $\Omega$, and every partial derivative $\partial_ju : \Omega \to \mathbb{R}$ extends to a continuous function on $\overline{\Omega}$. The extension is unique and is again denoted by $\partial_ju$; the vector field of these extensions is again denoted by $\operatorname{grad} u$. We do not assume that $u$ extends beyond $\overline{\Omega}$. For $p \in \partial\Omega$ we call
$$
\partial_\nu u(p) = \langle \operatorname{grad} u(p), \nu(p) \rangle
$$
the **outward normal derivative** of $u$. It is a continuous function on $\partial\Omega$. We write $C^2(\Omega)$ for the set of twice continuously differentiable functions in $\Omega$.

The following hold.

1. (**Divergence theorem**) Let $X : \overline{\Omega} \to \mathbb{R}^n$ be continuous, and continuously differentiable in $\Omega$. Suppose that $\operatorname{div} X$ is absolutely integrable on $\Omega$, or that $\operatorname{div} X \ge 0$ everywhere in $\Omega$, or that $\operatorname{div} X \le 0$ everywhere in $\Omega$. Then $\operatorname{div} X$ is absolutely integrable on $\Omega$ and
   $$
   \int_\Omega \operatorname{div} X = \int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma.
   $$
2. (Integration by parts) If $u, v \in C^1(\overline{\Omega})$ and $1 \le j \le n$, then
   $$
   \int_\Omega u\,\partial_jv = \int_{\partial\Omega} uv\,\nu_j\,d\sigma - \int_\Omega v\,\partial_ju.
   $$
3. (**Green's first identity**) If $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$, $\operatorname{lap} u$ is absolutely integrable on $\Omega$ and $v \in C^1(\overline{\Omega})$, then
   $$
   \begin{aligned}
   &\int_\Omega \bigl(v\operatorname{lap} u + \langle \operatorname{grad} v, \operatorname{grad} u \rangle\bigr) \\
   &\quad = \int_{\partial\Omega} v\,\partial_\nu u\,d\sigma.
   \end{aligned}
   $$
   If $\operatorname{lap} u \ge 0$ in $\Omega$ or $\operatorname{lap} u \le 0$ in $\Omega$, then $\operatorname{lap} u$ is automatically absolutely integrable.
4. (**Green's second identity**) If both $u$ and $v$ satisfy the conditions on $u$ in (3), then
   $$
   \begin{aligned}
   &\int_\Omega \bigl(v\operatorname{lap} u - u\operatorname{lap} v\bigr) \\
   &\quad = \int_{\partial\Omega} \bigl(v\,\partial_\nu u - u\,\partial_\nu v\bigr)\,d\sigma.
   \end{aligned}
   $$
   In particular, for $u$ as in (3),
   $$
   \int_\Omega \operatorname{lap} u = \int_{\partial\Omega} \partial_\nu u\,d\sigma.
   $$
5. (Meaning of the normal derivative) If $u \in C^1(\overline{\Omega})$ and $p \in \partial\Omega$, then $p - t\nu(p) \in \Omega$ for all sufficiently small $t > 0$ and
   $$
   \partial_\nu u(p) = \lim_{t \to 0+} \frac{u(p) - u(p - t\nu(p))}{t}.
   $$
6. (Size of boundary values) There is a real number $C \ge 0$ depending only on $\Omega$ such that for every $u \in C^1(\overline{\Omega})$
   $$
   \int_{\partial\Omega} u^2\,d\sigma \le C\int_\Omega \bigl(u^2 + |u|\,\lVert \operatorname{grad} u \rVert\bigr).
   $$
:::

## 직관

건물 안에서 생긴 사람 수를 세는 방법은 둘입니다. 방마다 늘어난 수를 모두 더하거나, 문 앞에 서서 나가는 사람을 셉니다. 안에 쌓이지 않는다면 두 수는 같습니다. 발산은 점마다 생기는 양이고 $\langle X, \nu \rangle$는 경계의 문을 나가는 양입니다. 안쪽의 칸막이를 넘는 흐름은 한 방에서 나가면서 옆방으로 들어가므로 더하면 사라지고, 바깥 경계를 넘는 것만 남습니다.

가정을 이렇게 적은 데에는 쓸 곳이 있습니다. 푸아송 방정식의 해는 안쪽에서 두 번 미분할 수 있고 기울기가 경계까지 연속이어도 둘째 도함수는 경계에서 발산할 수 있습니다. 그런 해에 발산 정리를 쓰려면 벡터장이 $\overline{\Omega}$의 둘레까지 매끄럽다고 가정할 수 없습니다. (1)은 벡터장의 도함수에 경계까지의 연속을 요구하지 않습니다. 발산의 부호가 정해져 있으면 적분가능성도 따로 확인하지 않아도 됩니다.

그린의 항등식은 여러 변수의 부분적분입니다. 첫째 항등식에서 $v = u$로 두면 에너지 $\int_\Omega \lVert \operatorname{grad} u \rVert^2$이 경계의 값으로 나타나고, 여기서 해의 유일성이 나옵니다. 둘째 항등식은 $u$의 방정식을 $v$의 방정식으로 옮깁니다. $v$를 그린 함수로 고르면 $u$의 값을 자료의 적분으로 적는 공식이 됩니다.

## 증명

:::idea
경계 가까이에서 $0$으로 깎은 함수를 벡터장에 곱하면 경계의 항이 없는 부분적분을 쓸 수 있다. 깎는 함수의 도함수는 경계를 따라 있는 얇은 층에만 있고, 층을 얇게 하면 그 적분이 경계 위의 적분이 된다.
:::

:::hint
$\zeta_\delta(G)$를 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (2)의 것으로 두고 $\int_\Omega \zeta_\delta(G)\operatorname{div} X$를 부분적분합니다.
:::

:::hint
(3)은 벡터장 $v\operatorname{grad} u$에, (6)은 $u^2N$에 (1)을 씁니다.
:::

:::proof
$C^1(\overline{\Omega})$의 정의에서 늘인 함수가 하나뿐인 것은 $\Omega$가 $\overline{\Omega}$에서 조밀하기 때문이다. $\partial\Omega$는 [[heine-borel-in-rn|콤팩트]]하고 $\nu$는 그 위에서 연속이므로(법벡터는 매끄러운 $N$의 제한이다) $\partial_\nu u$는 연속이다.

**(1).** 정의함수 $G$와, [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (2)의 (iii)의 $N$을 잡는다. $\partial\Omega$를 포함하는 열린집합 $O_1$에서 $N = -\operatorname{grad} G/\lVert \operatorname{grad} G \rVert$이다. $\zeta$와 $\zeta_\delta$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (2)의 것이다. $\frac12$에서 $1$까지의 [[smooth-bump-functions|이음 함수]]가 그런 $\zeta$이다. 콤팩트 집합 $\overline{\Omega} - O_1$은 $\partial\Omega$와 만나지 않으므로 공집합이거나 그 위에서 $G$가 양수인 최솟값을 가진다. 따라서 작은 $\delta > 0$에서 $x \in \overline{\Omega}$이고 $G(x) \le \delta$이면 $x \in O_1$이다. 그런 $\delta$만 본다.

$\varphi = \zeta_\delta(G)$는 $\Omega$에서 매끄럽고 $\Omega$에 포함되는 콤팩트 집합 $\{x \in \overline{\Omega} : G(x) \ge \delta/2\}$ 밖에서 $0$이다. $\zeta_\delta'(G(x)) \ne 0$이면 $G(x) \le \delta$이므로 $\operatorname{grad} \varphi = \zeta_\delta'(G)\operatorname{grad} G = -\zeta_\delta'(G)\lVert \operatorname{grad} G \rVert N$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\begin{aligned}
&\int_\Omega \zeta_\delta(G)\operatorname{div} X \\
&\quad = -\int_\Omega \langle \operatorname{grad} \varphi, X \rangle \\
&\quad = \int_\Omega \zeta_\delta'(G)\lVert \operatorname{grad} G \rVert\,\langle X, N \rangle
\end{aligned}
$$
이다. $\langle X, N \rangle$는 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $\langle X, \nu \rangle$이므로 매끄러운 경계 위의 적분의 (2)에 의해
$$
\lim_{\delta \to 0+} \int_\Omega \zeta_\delta(G)\operatorname{div} X = \int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma
$$
이다. 아래에서 $\mathcal{K}(\Omega)$는 $\Omega$에 포함되는 콤팩트 조르당 가측 집합 전체이다. $K \in \mathcal{K}(\Omega)$이면 $K$에서 $G$가 양수인 최솟값을 가지므로($K = \emptyset$이면 조건이 없다) 충분히 작은 $\delta$에서 $K$의 모든 점에서 $\zeta_\delta(G) = 1$이다.

$\operatorname{div} X$가 절대적분가능하다고 하자. $\varepsilon > 0$이면 [[integral-on-an-open-set|열린집합 위의 적분]]의 정의에 의해 $\int_\Omega |{\operatorname{div} X}| - \int_K |{\operatorname{div} X}| < \varepsilon$인 $K \in \mathcal{K}(\Omega)$가 있다. 작은 $\delta$에서 $1 - \zeta_\delta(G)$는 $K$에서 $0$이고 값이 $0$ 이상 $1$ 이하이므로, 같은 항목의 (4)와 (5)의 (ii)에 의해
$$
\begin{aligned}
&\Bigl|\int_\Omega \bigl(1 - \zeta_\delta(G)\bigr)\operatorname{div} X\Bigr| \\
&\quad \le \int_\Omega |{\operatorname{div} X}| - \int_K |{\operatorname{div} X}| < \varepsilon
\end{aligned}
$$
이다. 따라서 위의 극한은 $\int_\Omega \operatorname{div} X$이다.

$\Omega$에서 $\operatorname{div} X \ge 0$이라 하자. $K \in \mathcal{K}(\Omega)$이면 충분히 작은 모든 $\delta$에서
$$
\int_K \operatorname{div} X \le \int_\Omega \zeta_\delta(G)\operatorname{div} X
$$
이므로 $\int_K \operatorname{div} X \le \int_{\partial\Omega} \langle X, \nu \rangle\,d\sigma$이다. $K$에 대한 상한을 잡으면 $\int_\Omega \operatorname{div} X < \infty$이고, $\operatorname{div} X$는 절대적분가능하므로 앞의 경우가 된다. $\operatorname{div} X \le 0$이면 $-X$에 이것을 쓴다.

**(2).** $X = uv\,e_j$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며 $\operatorname{div} X = u\,\partial_jv + v\,\partial_ju$이다. 두 항은 콤팩트 집합 $\overline{\Omega}$ 위의 연속함수의 제한이라 유계이고 $\Omega$는 조르당 가측이므로 저마다 절대적분가능하다. (1)을 쓰고 $\langle X, \nu \rangle = uv\,\nu_j$를 넣는다.

**(3).** 마지막 문장은 (1)을 $X = \operatorname{grad} u$에 쓴 것이다. 일반의 $v$에서는 $X = v\operatorname{grad} u$가 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며, [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (8)의 (ii)에 의해 $\operatorname{div} X = v\operatorname{lap} u + \langle \operatorname{grad} v, \operatorname{grad} u \rangle$이다. 첫 항은 절대적분가능한 함수에 유계인 연속함수를 곱한 것이고 둘째 항은 유계인 연속함수이므로 $\operatorname{div} X$는 절대적분가능하다. $\partial\Omega$에서 $\langle X, \nu \rangle = v\,\partial_\nu u$이다.

**(4).** (3)과, (3)에서 $u$와 $v$를 바꾼 식의 차이다. 둘째 식은 첫째 식에서 $v = 1$로 둔 것이다.

**(5).** $\nu = \nu(p)$로 쓰고 경계가 매끄러운 유계 열린집합의 (4)의 $R_0$을 잡는다. $0 < t \le R_0$이면 $p - t\nu$와 $p - R_0\nu$의 거리는 $R_0 - t < R_0$이므로 $p - t\nu \in \Omega$이다. $t$에서의 값이 $u(p - t\nu)$인 함수는 $[0, R_0]$에서 연속이고 $(0, R_0]$에서 미분가능하며 도함수는 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]에 의해 $-\langle \operatorname{grad} u(p - t\nu), \nu \rangle$이다. [[mean-value-theorem|평균값 정리]]에 의해 $0 < s < t$인 $s$가 있어
$$
\frac{u(p) - u(p - t\nu)}{t} = \langle \operatorname{grad} u(p - s\nu), \nu \rangle
$$
이다. $t \to 0+$이면 $s \to 0+$이고 $\operatorname{grad} u$는 $\overline{\Omega}$에서 연속이므로 오른쪽은 $\partial_\nu u(p)$로 간다.

**(6).** $N$을 (1)의 것으로 두고 $X = u^2N$에 (1)을 쓴다. $\partial\Omega$에서 $\langle X, \nu \rangle = u^2$이고
$$
\operatorname{div} X = u^2\operatorname{div} N + 2u\langle \operatorname{grad} u, N \rangle
$$
은 $\Omega$에서 유계인 연속함수이다. $C$를 $\overline{\Omega}$에서 $|{\operatorname{div} N}|$의 최댓값과 $2\lVert N \rVert$의 최댓값 가운데 큰 것으로 두면 $\operatorname{div} X \le C(u^2 + |u|\,\lVert \operatorname{grad} u \rVert)$이다. $N$을 $u$와 관계없이 한 번 잡아 두면 $C$는 $\Omega$만으로 정해진다.
:::

## 예시와 반례

:::example[공에서 확인하기]
$\Omega = B(0, R)$, $u(x) = \lVert x \rVert^2$이라 합시다. $\operatorname{lap} u = 2n$이고 $\Omega$의 부피는 $\kappa_nR^n$이므로 $\int_\Omega \operatorname{lap} u = 2n\kappa_nR^n$입니다. 경계에서 $\partial_\nu u = \langle 2x, x/R \rangle = 2R$이고 $|\partial\Omega| = n\kappa_nR^{n-1}$이므로 오른쪽도 $2n\kappa_nR^n$입니다.
:::

:::example[한 변수의 부분적분]
$n = 1$이고 $\Omega = (a, b)$이면 $\nu(a) = -1$, $\nu(b) = 1$이고 경계 위의 적분은 두 점의 값의 합입니다. (2)는
$$
\int_a^b uv' = u(b)v(b) - u(a)v(a) - \int_a^b u'v
$$
가 됩니다. $\Omega$가 구간 여럿의 합집합이면 구간마다 두 끝의 항이 나옵니다.
:::

:::example[도함수가 경계에서 발산하는 벡터장]
평면의 단위 원판에서 $u(x) = (1 - \lVert x \rVert^2)^{3/2}$이라 합시다. $\operatorname{grad} u = -3(1 - \lVert x \rVert^2)^{1/2}x$는 닫힌 원판까지 연속이고 경계에서 $0$이므로 $u \in C^1(\overline{\Omega})$입니다. $r = \lVert x \rVert$로 쓰면
$$
\operatorname{lap} u = \frac{9r^2 - 6}{\sqrt{1 - r^2}}
$$
이고 경계로 갈 때 $\infty$로 커집니다. 그래도 절대적분가능하므로 (4)에 의해 $\int_\Omega \operatorname{lap} u = 0$이어야 합니다. 극좌표에서 $t = 1 - r^2$으로 바꾸면 이 적분은 $\pi\int_0^1 (3t^{-1/2} - 9t^{1/2})\,dt = \pi(6 - 6) = 0$입니다.
:::

:::counterexample[원점에서 연속이 아닌 벡터장]
$n \ge 2$이고 $X(x) = x/\lVert x \rVert^n$이라 하면 원점이 아닌 점에서 $\operatorname{div} X = 0$입니다. 단위 구면에서 $\langle X, \nu \rangle = 1$이므로 나가는 양은 $n\kappa_n$이고 $0$이 아닙니다. 원점에서의 값을 어떻게 정해도 $X$는 원점에서 연속이 아니므로, $\Omega = B(0, 1)$에서 (1)의 가정을 만족하지 않습니다. 원점에 점으로 모인 원천이 있는 셈이고, 라플라시안의 기본해가 이 벡터장에서 나옵니다. 껍질 $\{x : r < \lVert x \rVert < 1\}$에서는 정리가 맞습니다. 안쪽 구면에서 $\langle X, \nu \rangle = -r^{1-n}$이고 그 넓이가 $n\kappa_nr^{n-1}$이라 두 경계의 기여가 지워집니다.
:::

:::counterexample[발산의 절대적분가능성]
$\Omega = (0, 1)$이고 $0 < x \le 1$에서 $X(x) = x\sin(1/x)$, $X(0) = 0$이라 합시다. $X$는 $[0, 1]$에서 연속이고 $(0, 1)$에서 연속미분가능합니다. 그런데 $X'(x) = \sin(1/x) - \cos(1/x)/x$이고 $s = 1/x$로 바꾸면 $\int_0^1 |{\cos(1/x)}|/x\,dx = \int_1^\infty |{\cos s}|/s\,ds = \infty$이므로 $X'$은 절대적분가능하지 않습니다. 이 사이트의 뜻으로 $\int_\Omega X'$은 정해지지 않습니다. 경계 쪽의 값 $X(1) - X(0) = \sin 1$은 그대로 있습니다. $X'$의 부호가 한 가지였다면 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[$u \in C^1(\overline{\Omega})$가 $\Omega$에서 [[harmonic-function-in-rn|조화함수]]이고 $\partial\Omega$에서 $u\,\partial_\nu u \le 0$이면 $u$에 대하여 무엇을 말할 수 있습니까?]
(3)에서 $v = u$로 두면 $\int_\Omega \lVert \operatorname{grad} u \rVert^2 = \int_{\partial\Omega} u\,\partial_\nu u\,d\sigma \le 0$입니다. 왼쪽의 피적분함수는 $0$ 이상인 연속함수이므로 $\Omega$에서 $\operatorname{grad} u = 0$이고, $u$는 $\Omega$의 연결성분마다 상수입니다. 경계에서 $u = 0$이거나 $\partial_\nu u = 0$인 경우가 여기에 듭니다.
:::

:::check[정사각형 $\{x : 0 < x_1 < 1,\ 0 < x_2 < 1\}$에서 발산 정리를 쓰고 싶을 때 이 정리를 인용할 수 있습니까?]
인용할 수 없습니다. 정사각형의 경계는 모서리에서 매끄럽지 않습니다. 벡터장이 닫힌 정사각형을 포함하는 열린집합에서 연속미분가능하면 벡터해석에서 배운 상자의 발산 정리를 쓰면 됩니다. 그렇지 않으면 조금 작은 정사각형에서 쓰고 극한을 잡는 것처럼 따로 논증해야 합니다.
:::
