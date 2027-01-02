---
title: 헬름홀츠 방정식의 해의 해석성
title_en: Analyticity of Solutions of the Helmholtz Equation
aliases: [헬름홀츠 방정식의 유일한 연장, 영 연장과 헬름홀츠 방정식, unique continuation for the Helmholtz equation, real analyticity of Helmholtz solutions]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B60", "35B65"]
level: grad
summary: 헬름홀츠 방정식의 해에 지수함수를 곱하면 한 차원 높은 곳의 조화함수가 된다는 것을 써서, 해가 매끄럽고 실해석적이며 열린집합에서 0 이면 전체에서 0 임을 보인다. 해의 고른 극한도 해이고, 경계에서 값과 법선도함수가 함께 0 인 해는 0 뿐이라는 것도 증명한다.
requires: [open-set-in-metric-space, complex-number, complex-valued-integrals-over-open-sets, vector-fields-and-forms, open-ball, zero-derivative-on-connected-open-set, harmonic-function-in-rn, sobolev-space-h1-zero, smoothness-of-eigenfunctions, derivative-of-complex-valued-function, weyl-lemma, addition-law-of-complex-exponential, real-analyticity-of-harmonic-functions, square-integrable-functions-on-an-open-set, interior-estimates-for-harmonic-functions, restriction-and-zero-extension-in-l2, weak-derivatives-of-classical-functions, orthogonal-matrix, iterated-integrals-on-open-sets, l2-space-of-an-open-set]
proof: full
sources:
  - ref: liu-sun-zhang-generalized-rellich
    loc: "2절 p.3; 2.1절 Lemma 2.2 의 증명 p.5, Lemma 2.4 의 증명 p.6"
    checked: original
    note: "출처는 평면에서 흩어진 파동이 해석적이라는 것을 기본해의 해석성으로 설명하고(p.3), 큰 원판 밖에서 0 인 해가 바깥 영역 전체에서 0 이라는 결론을 해석성에서 얻는다(Lemma 2.2 와 Lemma 2.4 의 증명). (1)과 (2)는 모든 차원에서 그 사실을 증명한 것이다. 지수함수를 곱해 조화함수로 옮기는 증명과 (3), (4)는 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]], $\kappa$는 [[complex-number|복소수]]이다. 복소수값 함수의 편도함수와 연속미분가능성은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. 두 번 연속미분가능한 $u : \Omega \to \mathbb{C}$가 $\Omega$의 모든 점에서
$$
\operatorname{lap} u + \kappa^2u = 0
$$
을 만족할 때 $u$를 이 항목에서 **해**라 한다. $\kappa = 0$이어도 된다. 편미분의 목록 $\tau = (j_1, \dots, j_N)$에 대하여 $\partial_\tau = \partial_{j_1}\cdots\partial_{j_N}$, $|\tau| = N$으로 쓴다.

1. (**해석성**) $u$가 해이면 $x \in \Omega$, $t \in \mathbb{R}$에서
   $$
   v(x, t) = u(x)\exp(\kappa t)
   $$
   로 정한 함수의 실수부와 허수부는 $\mathbb{R}^{n+1}$의 열린집합 $\Omega \times \mathbb{R}$에서 [[harmonic-function-in-rn|조화함수]]이다. 따라서 다음이 성립한다.
   - (i) $u$는 매끄럽다.
   - (ii) $r > 0$, $B(p, r) \subseteq \Omega$이고 $B(p, r)$에서 $|u| \le M$이면, $|\tau| = N \ge 1$일 때
     $$
     \begin{aligned}
     &|\partial_\tau u(p)| \\
     &\ \le \Bigl(\frac{(n + 1)N}{r}\Bigr)^N \\
     &\qquad \cdot \exp\bigl(|\operatorname{Re}\kappa|\,r\bigr)M
     \end{aligned}
     $$
     이다.
   - (iii) (ii)의 가정에서 $\lVert h \rVert < \dfrac{r}{(n + 1)e + 1}$이면
     $$
     \begin{aligned}
     &u(p + h) = u(p) \\
     &\ + \sum_{N=1}^{\infty}\frac{1}{N!}\sum_{j_1=1}^{n}\cdots\sum_{j_N=1}^{n} \\
     &\qquad\qquad h_{j_1}\cdots h_{j_N} \\
     &\qquad\qquad \cdot \partial_{j_1}\cdots\partial_{j_N}u(p)
     \end{aligned}
     $$
     이고 $N$에 대한 급수는 절대수렴한다. $e$는 자연로그의 밑이다.
2. (**유일한 연장**) $\Omega$가 연결이고 $u$가 해라 하자. $\Omega$의 한 점에서 $u$와 $u$의 모든 편도함수가 $0$이면 $\Omega$에서 $u = 0$이다. 따라서 $\Omega$에 포함되는 공집합이 아닌 열린집합에서 $u = 0$이면 $\Omega$에서 $u = 0$이다.
3. (**해의 극한**) $(u_m)$이 해의 열이고, 함수 $u : \Omega \to \mathbb{C}$가 있어 $\Omega$에 포함되는 모든 콤팩트 집합 위에서 $(u_m)$이 $u$로 고르게 수렴한다고 하자. 그러면 $u$는 해이고, 모든 $\tau$와 $\Omega$에 포함되는 모든 콤팩트 집합 위에서 $(\partial_\tau u_m)$은 $\partial_\tau u$로 고르게 수렴한다.
4. (**경계에서 값과 법선도함수가 함께 $0$인 해**) $\kappa = k \ge 0$이 실수라 하자.
   - (i) $\overline{\Omega} \ne \mathbb{R}^n$이고 $u \in \mathbf{H}^1_0(\Omega)$가([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]) 모든 $v \in \mathbf{H}^1(\Omega)$에서
     $$
     \langle \mathsf{D}u, \mathsf{D}v \rangle = k^2\langle u, v \rangle
     $$
     를 만족하면 $u = 0$이다. 모든 $\varphi \in C_c^\infty(\mathbb{R}^n)$에서 $v = J_\Omega(\varphi|_\Omega)$일 때의 식만 가정해도 된다.
   - (ii) $\Omega$가 연결이고, $q \in \mathbb{R}^n$, $\delta > 0$이며 $\theta$가 단위벡터이고
     $$
     \begin{aligned}
     &\Omega \cap B(q, \delta) \\
     &\ = \{x \in B(q, \delta) : \\
     &\qquad \langle x - q, \theta \rangle > 0\}
     \end{aligned}
     $$
     이라 하자. $\Gamma = \{x \in B(q, \delta) : \langle x - q, \theta \rangle = 0\}$으로 둔다. 해 $u$와 $u$의 일계 편도함수가 모두 $\Omega \cup \Gamma$의 연속함수로 넓혀지고, $\Gamma$의 모든 점에서 $u = 0$이고 $\langle \operatorname{grad} u, \theta \rangle = 0$이면 $\Omega$에서 $u = 0$이다.

(4)의 (i)에서 $\mathbf{H}^1$의 원소는 실수인 것이다. 복소수값일 때에는 $k$가 실수이므로 실수부와 허수부가 저마다 가정을 만족하고, 두 원소에 따로 쓰면 된다.
:::

:::english
Let $n$ be a natural number, $\Omega$ a nonempty open subset of $\mathbb{R}^n$ and $\kappa$ a complex number. In this entry a **solution** is a twice continuously differentiable $u : \Omega \to \mathbb{C}$ with $\operatorname{lap} u + \kappa^2u = 0$ at every point of $\Omega$; $\kappa = 0$ is allowed. For a list $\tau = (j_1, \dots, j_N)$ write $\partial_\tau = \partial_{j_1}\cdots\partial_{j_N}$ and $|\tau| = N$.

1. (**Analyticity**) If $u$ is a solution, the real and imaginary parts of $v(x, t) = u(x)\exp(\kappa t)$ are harmonic in the open set $\Omega \times \mathbb{R}$ of $\mathbb{R}^{n+1}$. Hence:
   - (i) $u$ is smooth.
   - (ii) If $r > 0$, $B(p, r) \subseteq \Omega$ and $|u| \le M$ on $B(p, r)$, then for $|\tau| = N \ge 1$
     $$
     \begin{aligned}
     &|\partial_\tau u(p)| \\
     &\ \le \Bigl(\frac{(n + 1)N}{r}\Bigr)^N \\
     &\qquad \cdot \exp\bigl(|\operatorname{Re}\kappa|\,r\bigr)M .
     \end{aligned}
     $$
   - (iii) Under the assumptions of (ii), if $\lVert h \rVert < \dfrac{r}{(n + 1)e + 1}$ then
     $$
     \begin{aligned}
     &u(p + h) = u(p) \\
     &\ + \sum_{N=1}^{\infty}\frac{1}{N!}\sum_{j_1=1}^{n}\cdots\sum_{j_N=1}^{n} \\
     &\qquad\qquad h_{j_1}\cdots h_{j_N} \\
     &\qquad\qquad \cdot \partial_{j_1}\cdots\partial_{j_N}u(p),
     \end{aligned}
     $$
     and the series in $N$ converges absolutely. Here $e$ is the base of the natural logarithm.
2. (**Unique continuation**) Let $\Omega$ be connected and $u$ a solution. If $u$ and all its partial derivatives vanish at one point of $\Omega$, then $u = 0$ in $\Omega$. Hence $u = 0$ in $\Omega$ as soon as $u = 0$ on a nonempty open subset of $\Omega$.
3. (**Limits of solutions**) Let $(u_m)$ be a sequence of solutions converging uniformly on every compact subset of $\Omega$ to a function $u : \Omega \to \mathbb{C}$. Then $u$ is a solution, and for every $\tau$ the sequence $(\partial_\tau u_m)$ converges to $\partial_\tau u$ uniformly on every compact subset of $\Omega$.
4. (**Solutions whose value and normal derivative both vanish on the boundary**) Let $\kappa = k \ge 0$ be real.
   - (i) Let $\overline{\Omega} \ne \mathbb{R}^n$ and let $u \in \mathbf{H}^1_0(\Omega)$ satisfy $\langle \mathsf{D}u, \mathsf{D}v \rangle = k^2\langle u, v \rangle$ for all $v \in \mathbf{H}^1(\Omega)$. Then $u = 0$. It is enough to assume the identity for $v = J_\Omega(\varphi|_\Omega)$ with $\varphi \in C_c^\infty(\mathbb{R}^n)$.
   - (ii) Let $\Omega$ be connected, $q \in \mathbb{R}^n$, $\delta > 0$, $\theta$ a unit vector, and
     $$
     \begin{aligned}
     &\Omega \cap B(q, \delta) \\
     &\ = \{x \in B(q, \delta) : \\
     &\qquad \langle x - q, \theta \rangle > 0\}.
     \end{aligned}
     $$
     Put $\Gamma = \{x \in B(q, \delta) : \langle x - q, \theta \rangle = 0\}$. If a solution $u$ and its first partial derivatives extend continuously to $\Omega \cup \Gamma$, and $u = 0$ and $\langle \operatorname{grad} u, \theta \rangle = 0$ at every point of $\Gamma$, then $u = 0$ in $\Omega$.

In (4)(i) the elements of $\mathbf{H}^1$ are real. In the complex-valued case the real and imaginary parts satisfy the assumption separately, because $k$ is real, and the statement is applied to each.
:::

## 직관

한 진동수로 진동하는 파동의 진폭은 헬름홀츠 방정식을 만족합니다. 조화함수의 방정식에 $\kappa^2u$가 하나 붙었을 뿐인데, 조화함수에서 어렵게 얻은 성질을 처음부터 다시 증명해야 할까요? 그럴 필요가 없습니다. 변수를 하나 더 두고 $\exp(\kappa t)$를 곱하면 $t$로 두 번 미분할 때 $\kappa^2$이 나와서, 붙어 있던 항을 새 변수의 이계도함수가 대신합니다. 곧 $n$차원의 해는 $n + 1$차원의 조화함수를 $t = 0$에서 자른 것입니다. 매끄러움과 테일러 급수, 도함수의 어림, 극한이 모두 조화함수의 것을 자르기만 하면 나옵니다.

(2)는 파동이 어느 한 곳에서만 가만히 있을 수 없다는 말입니다. 조그만 열린집합에서 진폭이 $0$이면 그곳과 이어진 영역 전체에서 $0$입니다. 이것은 진동수가 하나로 정해져 있기 때문에 생기는 일입니다. 시간에 따라 변하는 파동은 정해진 속력으로 퍼지므로, 아직 아무것도 도착하지 않은 곳에서는 얼마 동안 $0$일 수 있습니다.

(4)는 경계에서 읽는 유일성입니다. 한 변수의 방정식 $u'' + k^2u = 0$에서 한 점의 $u$와 $u'$이 $0$이면 $u = 0$인 것과 같은 일이 여러 변수에서도 일어납니다. 경계 바깥을 $0$으로 채운 함수가 경계를 넘어서도 해가 되고, 그러면 (2)에 걸리기 때문입니다. 값만 $0$이거나 법선도함수만 $0$인 해는 얼마든지 있습니다.

도함수를 $|u|$의 상한 대신 제곱의 적분으로 어림하는 것이 필요하면 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (3)을 쓰면 됩니다.

## 증명

:::idea
(1)은 $v = u\exp(\kappa t)$의 라플라시안을 계산하는 한 줄이고, 나머지는 조화함수의 정리를 $v$에 쓰는 것이다. (4)는 $u$를 바깥에서 $0$으로 늘인 것이 경계를 넘어서도 약한 뜻의 해라는 것을 보이고 (2)를 쓴다.
:::

:::hint
$|\partial_\tau u(p)|$를 어림할 때 실수부와 허수부를 따로 어림하면 상수가 두 배가 된다. 절댓값이 $1$인 복소수를 곱해 $\partial_\tau u(p)$를 $0$ 이상인 실수로 만든 뒤 실수부만 본다.
:::

:::hint
(2)에서 $u$와 모든 편도함수가 $0$인 점 전체의 집합은 열린집합이기도 하고 닫힌집합이기도 하다.
:::

:::hint
(4)의 (ii)에서 평면보다 $\varepsilon$만큼 안쪽에서 부분적분하고 $\varepsilon$을 $0$으로 보낸다.
:::

:::proof
**(1).** $x$의 좌표만의 라플라시안은 $\exp(\kappa t)\operatorname{lap} u = -\kappa^2u\exp(\kappa t)$이고, $\exp(\kappa t)$를 $t$로 두 번 미분하면 $\kappa^2\exp(\kappa t)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)). 둘을 더하면 $0$이므로 $v$의 라플라시안은 $0$이고, $\operatorname{Re} v$와 $\operatorname{Im} v$는 $\Omega \times \mathbb{R}$에서 조화이다. 조화함수는 매끄러우므로([[weyl-lemma|바일의 보조정리]]의 (4)) $u(x) = v(x, 0)$도 매끄럽다. 이것이 (i)이다.

(ii)의 가정을 하자. $\gamma$가 $|\gamma| = 1$인 복소수이면 $h_\gamma = \operatorname{Re}(\gamma v)$도 조화함수이다. $(x, t)$가 $\mathbb{R}^{n+1}$의 공 $B((p, 0), r)$의 점이면 $\lVert x - p \rVert < r$이고 $|t| < r$이므로, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해
$$
\begin{aligned}
|h_\gamma(x, t)| &\le |u(x)|\exp(t\operatorname{Re}\kappa) \\
&\le \exp\bigl(|\operatorname{Re}\kappa|\,r\bigr)M
\end{aligned}
$$
이다. $\gamma\,\partial_\tau u(p) = |\partial_\tau u(p)|$가 되도록 $\gamma$를 잡으면 $\partial_\tau h_\gamma(p, 0) = |\partial_\tau u(p)|$이므로, [[real-analyticity-of-harmonic-functions|조화함수의 해석성]]의 (1)을 $n + 1$차원에서 $h_\gamma$에 쓰면 (ii)이다. 같은 항목의 (2)의 (ii)를 $\operatorname{Re} v$와 $\operatorname{Im} v$에, 마지막 좌표가 $0$인 벡터 $(h, 0)$에서 쓰면 (iii)이다. 마지막 좌표가 $0$이므로 $t$로 미분한 항은 급수에서 모두 사라진다.

**(2).** $A$를 $u$와 $u$의 모든 편도함수가 $0$인 $\Omega$의 점 전체의 집합이라 하자. 편도함수는 모두 연속이므로 $\Omega - A$는 열린집합이다. $p \in A$이면 $C(p, r) \subseteq \Omega$인 $r > 0$을 잡는다. $|u|$는 콤팩트 집합 $C(p, r)$에서 유계이므로 (1)의 (iii)에 의해 $p$의 둘레의 어떤 공에서 $u = 0$이고, 그 공은 $A$에 포함된다. 따라서 $A$도 열린집합이다. $\Omega$는 연결이고 $A \ne \emptyset$이므로 $A = \Omega$이다. $u$가 공집합이 아닌 열린집합에서 $0$이면 그 점들은 $A$에 든다.

**(3).** $v_m = u_m\exp(\kappa t)$, $v = u\exp(\kappa t)$라 하자. $u$는 콤팩트 집합마다 연속함수의 고른 극한이므로 연속이다. $p \in \Omega$이고 $C(p, r) \subseteq \Omega$라 하고 $G = B((p, 0), r)$로 두자. $G$의 점 $(x, t)$에서 $x \in C(p, r)$이고 $|t| < r$이므로 $(v_m)$은 $G$에서 $v$로 고르게 수렴하고, 이 함수들은 $G$에서 유계이고 연속이다. 따라서 $\operatorname{Re} v_m$은 $\operatorname{Re} v$로 $\mathbf{L}^2(G)$에서도 수렴한다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (i)). [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (3)에 의해 $J_G(\operatorname{Re} v) = J_Gh$인 조화함수 $h$가 있고, $\Omega$ 대신 $G$에서 쓴 모든 편도함수 $\partial_\tau\operatorname{Re} v_m$은 $G$에 포함되는 콤팩트 집합 위에서 $\partial_\tau h$로 고르게 수렴한다. 미분하지 않은 것을 보면 $h = \operatorname{Re} v$이다. 허수부도 같다.

그러므로 $v$는 $G$에서 조화이고, $v(x, t) = u(x)\exp(\kappa t)$의 라플라시안을 $t = 0$에서 쓰면 $B(p, r)$에서 $\operatorname{lap} u + \kappa^2u = 0$이다. 또 $t = 0$으로 제한하면 $(\partial_\tau u_m)$은 $C(p, \frac{r}{2})$ 위에서 $\partial_\tau u$로 고르게 수렴한다. $\Omega$에 포함되는 콤팩트 집합은 이런 공 $B(p, \frac{r}{2})$ 유한 개로 덮이므로 (3)이 나온다.

**(4)의 (i).** $w = \operatorname{ext}_{\mathbb{R}^n}u \in \mathbf{L}^2(\mathbb{R}^n)$을 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 영 연장이라 하자. $\varphi \in C_c^\infty(\mathbb{R}^n)$이면 $\varphi$와 그 모든 편도함수를 $\Omega$로 제한한 것은 $\mathcal{R}^2(\Omega)$의 연속미분가능한 함수이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathbf{H}^1(\Omega)$의 원소를 주고 약한 도함수는 보통의 도함수가 주는 원소이다. 영 연장의 (2)의 (ii)와 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해
$$
\begin{aligned}
&\langle w, J_{\mathbb{R}^n}(\operatorname{lap}\varphi) \rangle \\
&\ = \sum_{j=1}^{n}\bigl\langle u, \mathsf{D}_jJ_\Omega(\partial_j\varphi|_\Omega) \bigr\rangle \\
&\ = -\sum_{j=1}^{n}\bigl\langle \mathsf{D}_ju, J_\Omega(\partial_j\varphi|_\Omega) \bigr\rangle \\
&\ = -\bigl\langle \mathsf{D}u, \mathsf{D}J_\Omega(\varphi|_\Omega) \bigr\rangle
\end{aligned}
$$
이고, 가정에 의해 이것은 $-k^2\langle u, J_\Omega(\varphi|_\Omega) \rangle = -k^2\langle w, J_{\mathbb{R}^n}\varphi \rangle$이다. 그러므로 $w$는 $\lambda = k^2$일 때 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)의 가정을 $\mathbb{R}^n$에서 만족하고, $w = J_{\mathbb{R}^n}U$이며 $\operatorname{lap} U + k^2U = 0$인 매끄러운 $U$가 있다.

$V = \mathbb{R}^n - \overline{\Omega}$는 공집합이 아닌 열린집합이다. $\psi \in C_c(\mathbb{R}^n)$가 $V$에 포함되는 콤팩트 집합 밖에서 $0$이면 $\operatorname{res}_\Omega J_{\mathbb{R}^n}\psi = 0$이므로 $\int U\psi = \langle w, J_{\mathbb{R}^n}\psi \rangle = 0$이다. $0$ 이상이고 $V$의 콤팩트 집합 밖에서 $0$인 연속함수 $\eta$에 대하여 $\psi = U\eta$로 두면 $\int U^2\eta = 0$이므로 $\eta > 0$인 곳에서 $U = 0$이고, 따라서 $V$에서 $U = 0$이다. $\mathbb{R}^n$은 연결이므로 (2)에 의해 $U = 0$이다. 그러므로 $w = 0$이고 $u = \operatorname{res}_\Omega w = 0$이다.

**(4)의 (ii).** $k$가 실수이므로 실수부와 허수부를 따로 보아 $u$가 실수값이라 해도 된다. 평행이동과 [[orthogonal-matrix|직교행렬]]로 좌표를 바꾸어도 방정식은 그대로이므로([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)) $q = 0$, $\theta = e_n$이라 하자. $B = B(0, \frac{\delta}{2})$로 두고, $x_n > 0$인 $B$의 점에서 $w = u$, $x_n \le 0$인 점에서 $w = 0$이라 하자. $\Gamma$에서 $u = 0$이므로 $w$는 연속이고, 넓힌 $u$가 콤팩트 집합 $\{x \in C(0, \frac{\delta}{2}) : x_n \ge 0\}$에서 연속이므로 $w$는 유계이다.

$\varphi \in C_c^\infty(B)$라 하고 $0 < \varepsilon < \frac{\delta}{2}$라 하자. $F_j = u\,\partial_j\varphi - \varphi\,\partial_ju$로 두면 $x_n > 0$에서
$$
\begin{aligned}
\sum_{j=1}^{n}\partial_jF_j &= u\operatorname{lap}\varphi - \varphi\operatorname{lap} u \\
&= u\,(\operatorname{lap}\varphi + k^2\varphi)
\end{aligned}
$$
이다. $F_j$를 $\varphi$가 $0$인 곳에서 $0$으로 늘이면 반공간 $x_n > 0$에서 연속미분가능하고, 어떤 상자 밖에서 $0$이다. $x_n > \varepsilon$에서 $\partial_jF_j$를 먼저 $x_j$로 적분하면([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)) $j < n$일 때 $0$이고 $j = n$일 때 $-F_n$의 $x_n = \varepsilon$에서의 값이므로
$$
\begin{aligned}
&\int_{\{x \in B \,:\, x_n > \varepsilon\}}u\,(\operatorname{lap}\varphi + k^2\varphi) \\
&\ = -\int\bigl(u\,\partial_n\varphi - \varphi\,\partial_nu\bigr)(x', \varepsilon)\,dx'
\end{aligned}
$$
이다($x' \in \mathbb{R}^{n-1}$. $n = 1$이면 오른쪽은 적분이 아니라 $\varepsilon$에서의 값이다). $u$와 $\partial_nu$는 콤팩트 집합 $\{x \in C(0, \frac{\delta}{2}) : x_n \ge 0\}$에서 고르게 연속이고 $x_n = 0$에서 $0$이므로 $\varepsilon \to 0$일 때 오른쪽은 $0$으로 간다. 왼쪽은 $\int_B w\,(\operatorname{lap}\varphi + k^2\varphi)$로 간다. 그러므로 $J_Bw$는 [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)의 가정을 만족하고, 그 항목이 주는 매끄러운 해 $U$는 연속함수 $w$와 같다([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)). $w$는 연결인 $B$에서 해이고 $x_n < 0$에서 $0$이므로 (2)에 의해 $B$에서 $w = 0$이다. 따라서 $u$는 $\Omega$에 포함되는 공집합이 아닌 열린집합 $\{x \in B : x_n > 0\}$에서 $0$이고, 다시 (2)에 의해 $\Omega$에서 $u = 0$이다.
:::

## 예시와 반례

:::example[평면파의 도함수와 (1)의 어림]
$n = 1$, $\kappa = k > 0$이고 $u(x) = \exp(ikx)$이면 $|u| = 1$이고 $|u^{(N)}(p)| = k^N$입니다. (1)의 (ii)는 모든 $r > 0$에서
$$
k^N \le \Bigl(\frac{2N}{r}\Bigr)^N\exp(kr)
$$
이라는 말입니다. $r = \frac{N}{k}$로 두면 오른쪽은 $(2k)^Ne^N = (2e)^Nk^N$이 됩니다. 어림의 상수 $(2e)^N$은 헐겁지만, 파수에 따라 도함수가 $k^N$의 크기로 커진다는 것은 제대로 나타냅니다. 파수가 크면 반지름을 $\frac{1}{k}$의 크기로 잡아야 쓸 만한 어림이 됩니다.
:::

:::example[경계의 한 조각에서 잰 값으로 진폭 전체가 정해진다]
반공간 $x_n > 0$에서 진폭 $u$가 헬름홀츠 방정식을 만족하고, 벽 $x_n = 0$까지 값과 일계 편도함수가 연속이라고 합시다. 벽의 작은 원판에서 $u$와 $\partial_nu$를 쟀더니 두 해 $u_1$, $u_2$에서 같은 값이 나왔다면 $u_1 - u_2$에 (4)의 (ii)를 써서 $u_1 = u_2$를 얻습니다. 곧 작은 원판에서 잰 두 값이 반공간 전체의 진폭을 정합니다.

그렇다고 이것으로 계산해도 좋다는 뜻은 아닙니다. 평면에서 $s > 1$일 때
$$
\begin{aligned}
u(x) &= \frac{1}{s^2}\sin(ksx_1) \\
&\quad \cdot \sinh\bigl(k\sqrt{s^2 - 1}\,x_2\bigr)
\end{aligned}
$$
는 해이고, $x_2 = 0$에서 $u = 0$, $|\partial_2u| \le \frac{k}{s}$입니다. $s$를 키우면 벽에서 잰 두 값은 모두 $0$으로 다가가지만, $x_2 = \frac{1}{k}$에서의 가장 큰 값 $\frac{1}{s^2}\sinh\sqrt{s^2 - 1}$은 $s = 10$일 때 약 $105$이고 한없이 커집니다. 조금 잘못 잰 값에서 시작하면 답이 크게 달라질 수 있습니다.
:::

:::counterexample[값이나 법선도함수 가운데 하나만 $0$이다]
$k > 0$이고 $u(x) = \sin(kx_n)$이면 평면 $x_n = 0$에서 $u = 0$이지만 $\partial_nu = k$이고, $u$는 영함수가 아닙니다. $u(x) = \cos(kx_n)$은 $\partial_nu = 0$이지만 $u = 1$입니다. (4)의 (ii)에는 두 조건이 모두 필요합니다.

(4)의 (i)도 그렇습니다. $\Omega = (0, 1)$이고 $k = \pi$이면 $\sin(\pi x)$가 주는 원소는 $\mathbf{H}^1_0(\Omega)$에 들고, $v$를 $\mathbf{H}^1_0(\Omega)$의 원소로만 잡으면 $\langle \mathsf{D}u, \mathsf{D}v \rangle = \pi^2\langle u, v \rangle$입니다. 그러나 $v = 1$로 두면 왼쪽은 $0$이고 오른쪽은 $\pi^2\int_0^1\sin(\pi x)\,dx = 2\pi$이므로 모든 $v \in \mathbf{H}^1(\Omega)$에서 성립하지는 않습니다.
:::

:::counterexample[연결이 아닌 영역]
$\Omega$가 서로소인 두 열린 공의 합집합이면, 한 공에서 $0$이고 다른 공에서 $\exp(ikx_1)$인 함수는 해이고 열린집합에서 $0$이지만 영함수가 아닙니다. (2)의 연결은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(4)의 (i)에서 폐포가 전체 공간이 아니라는 가정은 어디에 쓰였나요?]
늘인 함수가 $0$인 열린집합이 바깥에 있어야 (2)를 쓸 수 있습니다. 가정을 뺀 경우로 $\Omega = \mathbb{R}^n$을 보면 늘일 것이 없어 이 논법은 아무것도 말해 주지 않습니다.
:::

:::check[방정식이 $\operatorname{lap} u - u = 0$이어도 (1)–(3)을 쓸 수 있나요?]
쓸 수 있습니다. $\kappa = i$이면 $\kappa^2 = -1$입니다. 이때 $v = u(x)\exp(it)$이고 $\operatorname{Re}\kappa = 0$이므로 (1)의 (ii)에 지수함수의 인수가 나타나지 않습니다.
:::
