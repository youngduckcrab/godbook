---
title: 열방정식의 해의 안쪽 매끄러움
title_en: Interior Regularity for the Heat Equation
aliases: [열방정식의 안쪽 정칙성, 열방정식의 약한 해의 매끄러움, 열방정식의 저타원성, 열방정식의 안쪽 도함수 어림, 해의 극한도 해, interior regularity, hypoellipticity of the heat operator, interior derivative estimates, Weyl lemma for the heat equation]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35K05", "35D30"]
level: grad
summary: "시공간의 아무 열린집합에서 열방정식을 적분으로만 만족하는 연속함수는 매끄럽고 보통의 뜻으로 해이다. 처음 값과 경계의 값이 얼마나 거친지는 상관이 없다. 해가 고르게 수렴하면 극한도 해이고, 도함수는 둘레의 온도의 크기로 눌린다."
requires: [euclidean-metric-on-rn, continuous-map, open-set-in-metric-space, partial-differential-equation, heat-equation-in-n-variables, heat-kernel-on-rn, uniqueness-for-the-heat-equation-on-rn, inhomogeneous-heat-equation-on-rn, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, parameter-integrals-over-open-sets, square-integrable-functions-on-an-open-set, smooth-map-on-a-subset, smooth-bump-functions, mollification-in-l2, classical-and-weak-solutions, compact-space, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, uniform-convergence, vector-fields-and-forms, derivative, finite-sum-of-reals]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Fundamental Solution 절 (heat.tex:754–963), 특히 열방정식의 연산자가 hypoelliptic 이라는 Corollary 와 증명 (heat.tex:895–903); Theorem distr_hypoTH 와 그 증명 (distributions.tex:2294–2366); Maximum Principle 절의 증명의 첫머리 (heat.tex:975–977)"
    checked: original
    note: "출처는 열핵이 초함수의 뜻으로 기본해라는 것을 증명하고, 원점 밖에서 매끄러운 기본해를 갖는 상수계수 연산자는 hypoelliptic 이라는 정리 distr_hypoTH 에서 (1)의 매끄러움에 해당하는 것을 따름정리로 얻는다. 약한 최대 원리의 증명은 이것을 써서 해가 안쪽에서 매끄럽다는 것으로 시작한다. 잘라 내는 함수를 곱하고 특이점이 원점뿐임을 쓰는 발상은 같다. 이 항목의 진술은 초함수 대신 연속함수와 시험함수의 적분으로 적었고, (1)의 증명은 뒤아멜 원리와 유일성으로 다시 썼다. (2)와 (3)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^{n+1}$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $\mathbb{R}^{n+1}$의 점을 $(x, t)$로 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 열린집합은 [[open-set-in-metric-space]], 콤팩트는 [[compact-space|콤팩트 공간]]의 것이다. $\partial_tu = \operatorname{lap} u + F$의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 포물 길이 $|\alpha|_*$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 시험함수의 집합 $C_c^\infty(G)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 함수의 열이 $G$의 **콤팩트 집합마다 고르게 수렴한다**는 것은 $G$에 포함되는 모든 콤팩트 집합 위에서 고르게 수렴한다는 뜻이다.

$G \subseteq \mathbb{R}^{n+1}$은 열린집합이다.

1. (**약한 해는 매끄러운 해이다**) $u : G \to \mathbb{R}$가 연속이고 $F : G \to \mathbb{R}$가 매끄럽다고 하자. 다음 둘은 서로 같다.
   - (가) 모든 $\varphi \in C_c^\infty(G)$에서
     $$
     \begin{aligned}
     &\int_G \bigl(u\,(\partial_t\varphi + \operatorname{lap}\varphi) \\
     &\qquad + F\varphi\bigr) = 0
     \end{aligned}
     $$
     이다.
   - (나) $u$는 $G$에서 $\partial_tu = \operatorname{lap} u + F$의 해이다.

   그리고 이때 $u$는 $G$에서 매끄럽다. 특히 $\partial_tu = \operatorname{lap} u$의 모든 해는 매끄럽다. (나)에서 (가)로 가는 데는 $F$가 연속이면 된다.
2. (**극한도 해이다**) 자연수 $k$마다 $u_k$가 $G$에서 $\partial_tu_k = \operatorname{lap} u_k + F_k$의 해이고, $u_k$와 $F_k$가 $G$의 콤팩트 집합마다 각각 $u$와 $F$로 고르게 수렴하며 $F$가 매끄럽다고 하자. 그러면 $u$는 매끄럽고 $G$에서 $\partial_tu = \operatorname{lap} u + F$의 해이다. 모든 $k$에서 $F_k = F$이면, 모든 번호 열 $\alpha$에서 $\partial_\alpha u_k$도 콤팩트 집합마다 $\partial_\alpha u$로 고르게 수렴한다.
3. (**안쪽 도함수의 어림**) 번호 열 $\alpha$마다 $n$과 $\alpha$만으로 정해지는 실수 $C_\alpha$가 있어 다음이 성립한다. $u$가 $G$에서 $\partial_tu = \operatorname{lap} u$의 해이고, $(x_0, t_0) \in G$, $\varrho > 0$이며
   $$
   \begin{aligned}
   Q &= \{(x, t) : \lVert x - x_0 \rVert \le \varrho, \\
   &\qquad t_0 - \varrho^2 \le t \le t_0\}
   \end{aligned}
   $$
   가 $G$에 포함되고 $Q$에서 $|u| \le M$이면
   $$
   |\partial_\alpha u(x_0, t_0)| \le C_\alpha M\,\varrho^{-|\alpha|_*}
   $$
   이다. 시각 $t_0$ 뒤의 $u$의 크기는 쓰이지 않는다.
:::

:::english
Let $G \subseteq \mathbb{R}^{n+1}$ be open. A sequence converges **uniformly on compact sets** if it converges uniformly on every compact subset of $G$.

1. (**Weak solutions are smooth solutions**) Let $u : G \to \mathbb{R}$ be continuous and $F : G \to \mathbb{R}$ smooth. Then (a) $\int_G (u(\partial_t\varphi + \operatorname{lap}\varphi) + F\varphi) = 0$ for all $\varphi \in C_c^\infty(G)$ if and only if (b) $u$ solves $\partial_tu = \operatorname{lap} u + F$ on $G$; and in this case $u$ is smooth on $G$. In particular every solution of $\partial_tu = \operatorname{lap} u$ is smooth. For (b) ⇒ (a), continuity of $F$ suffices.
2. (**Limits of solutions are solutions**) Let $u_k$ solve $\partial_tu_k = \operatorname{lap} u_k + F_k$ on $G$, let $u_k \to u$ and $F_k \to F$ uniformly on compact sets, and let $F$ be smooth. Then $u$ is smooth and solves $\partial_tu = \operatorname{lap} u + F$. If $F_k = F$ for all $k$, then $\partial_\alpha u_k \to \partial_\alpha u$ uniformly on compact sets for every $\alpha$.
3. (**Interior derivative estimates**) For each $\alpha$ there is $C_\alpha$, depending only on $n$ and $\alpha$, such that the following holds. Let $u$ solve $\partial_tu = \operatorname{lap} u$ on $G$, let $(x_0, t_0) \in G$ and $\varrho > 0$, and suppose $Q = \{\lVert x - x_0 \rVert \le \varrho,\ t_0 - \varrho^2 \le t \le t_0\} \subseteq G$ and $|u| \le M$ on $Q$. Then $|\partial_\alpha u(x_0, t_0)| \le C_\alpha M\varrho^{-|\alpha|_*}$. The size of $u$ after time $t_0$ is not used.
:::

## 직관

전체 공간에서는 처음 온도가 아무리 거칠어도 열핵이 곧바로 펴 주었습니다. 이 정리는 그 일이 어디에서나 일어난다고 말합니다. 물체의 일부분을 잠깐 동안 들여다볼 때, 그 전의 온도나 바깥에서 들어오는 열이 어떤 모양이었는지 몰라도 안쪽의 온도는 매끄럽습니다.

까닭은 열핵의 특이한 점이 시공간의 원점 하나뿐이라는 데 있습니다. 점 $(x, t)$의 온도를 둘레의 정보로 적으면 정보가 놓인 자리 $(y, s)$마다 $H(x - y, t - s)$나 그 기울기가 곱해져 나옵니다. 정보가 모두 $(x, t)$에서 떨어진 곳에 있으면 이 무게는 $(x, t)$에 대해 매끄럽고, 적분한 것도 매끄럽습니다. 증명에서는 안쪽에서 $1$이고 바깥으로 가며 $0$이 되는 함수 $\eta$를 곱해, 필요한 정보가 $\eta$가 변하는 껍질에만 있게 만듭니다.

(1)의 적분 조건은 방정식에 $\varphi$를 곱하고 모든 미분을 $\varphi$로 옮긴 것입니다. $u$를 미분하지 않고도 쓸 수 있으므로, 극한을 잡을 때 편합니다. 해들의 극한에서 미분과 극한의 순서를 걱정할 필요가 없고, 연속함수의 고른 수렴만 있으면 됩니다. 이것이 (2)입니다.

(3)의 지수는 다시 포물 길이로 셉니다. 반지름이 $\varrho$인 곳에서 본 온도를 길이는 $\varrho$, 시간은 $\varrho^2$을 단위로 재면 반지름 $1$인 경우가 됩니다. 단위를 되돌릴 때 $x$로 미분할 때마다 $\frac{1}{\varrho}$, $t$로 미분할 때마다 $\frac{1}{\varrho^2}$이 나옵니다.

## 증명

:::idea
매끄럽게 한 $v = u^{[\varepsilon]}$에 잘라 내는 함수 $\eta$를 곱하면 전체 공간의 비동차 방정식을 풉니다. 뒤아멜 원리와 유일성으로 $\eta v$를 열핵의 적분으로 쓰고, $v$의 미분을 열핵으로 옮깁니다. 그러면 식에 $v$의 미분이 남지 않아 $\varepsilon \to 0$으로 보낼 수 있습니다.
:::

:::hint
$(\partial_t - \operatorname{lap})(\eta v)$에서 $v$의 미분이 들어 있는 항은 $-2\langle \operatorname{grad}\eta, \operatorname{grad} v \rangle$뿐입니다. 이것을 $-2\operatorname{div}(v\operatorname{grad}\eta) + 2v\operatorname{lap}\eta$로 고쳐 쓰세요.
:::

:::hint
(3)에서는 시각 $t_0$ 뒤의 정보를 쓰지 않아야 합니다. $t < t_0$인 점에서 어림한 뒤 $t$를 $t_0$으로 보내세요. 열핵은 나중의 정보를 무시합니다.
:::

:::proof
**한 방향의 부분적분.** $g : \mathbb{R}^{n+1} \to \mathbb{R}$가 연속이고 어떤 콤팩트 집합 밖에서 $0$이며 $\partial_jg$가 있고 연속이면 $\int_{\mathbb{R}^{n+1}} \partial_jg = 0$이다($1 \le j \le n + 1$). [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)과 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)으로 $j$번째 좌표에 대한 적분을 안쪽에 놓으면, 안쪽은 멀리서 $0$인 함수의 도함수의 적분이므로 $0$이다.

**1에서 (나) ⇒ (가).** $F$는 연속이라고만 하자. $\varphi \in C_c^\infty(G)$라 하자. $u\varphi$, $u\,\partial_j\varphi$, $\varphi\,\partial_ju$는 $G$ 밖에서 $0$으로 늘이면 연속이고 콤팩트 집합 밖에서 $0$이며, 차례로 $t$, $x_j$, $x_j$에 대한 편도함수가 있고 연속이다. 위의 사실을 세 함수에 쓰면 $\int_G u\,\partial_t\varphi = -\int_G \varphi\,\partial_tu$이고 $\int_G u\,\partial_j\partial_j\varphi = -\int_G \partial_ju\,\partial_j\varphi = \int_G \varphi\,\partial_j\partial_ju$이다. 더하면 (가)의 왼쪽은 $\int_G (-\partial_tu + \operatorname{lap} u + F)\varphi = 0$이다.

**1에서 (가) ⇒ (나)와 매끄러움.** $p_0 \in G$라 하자. $\mathbb{R}^{n+1}$의 닫힌 공 $C(p_0, 3r)$가 $G$에 포함되는 $r > 0$을 잡고, $C(p_0, r)$와 $B(p_0, 2r)$의 [[smooth-bump-functions|범프 함수]]를 $\eta$라 하자. $0 < \varepsilon < r$이라 하고 $u$와 $F$를 [[mollification-in-l2|매끄럽게 한 함수]]를 $v = u^{[\varepsilon]}$, $F_\varepsilon = F^{[\varepsilon]}$이라 하면($\Omega = G$), 이들은 $B(p_0, 2r)$에서 정해지고 매끄럽다(그 항목의 (4)).

*방정식.* $p \in B(p_0, 2r)$일 때 $q$에서의 값이 $\varrho_\varepsilon(p - q)$인 함수 $\varphi$는 $C_c^\infty(G)$의 원소이다. $v$는 적분 안에서 미분할 수 있으므로([[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)) $\int_G u\,\partial_t\varphi = -\partial_tv(p)$이고 $\int_G u\operatorname{lap}\varphi = \operatorname{lap} v(p)$이다. (가)에 넣으면 $B(p_0, 2r)$에서
$$
\partial_tv = \operatorname{lap} v + F_\varepsilon
$$
이다.

*잘라 내기.* $\eta$는 $C(p_0, 2r)$ 밖에서 $0$이고 $v$는 $C(p_0, 2r)$를 품는 열린집합 $G_{[\varepsilon]}$에서 매끄러우므로, $\eta v$를 $C(p_0, 2r)$ 밖에서 $0$으로 늘인 것은 $\mathbb{R}^{n+1}$에서 매끄럽다. $g = \partial_t(\eta v) - \operatorname{lap}(\eta v)$라 하면
$$
\begin{aligned}
g &= \eta F_\varepsilon + v(\partial_t\eta - \operatorname{lap}\eta) \\
&\quad - 2\langle \operatorname{grad}\eta, \operatorname{grad} v \rangle \\
&= \eta F_\varepsilon + v(\partial_t\eta + \operatorname{lap}\eta) \\
&\quad - 2\operatorname{div}(v\operatorname{grad}\eta)
\end{aligned}
$$
이다($\operatorname{div}$는 $x$에 대한 것이다).

*열핵으로 쓰기.* $p_0$의 마지막 좌표를 $s_0$이라 하고 $t_- = s_0 - 3r$, $t_+ = s_0 + 3r$로 둔다. $\eta v$는 $\mathbb{R}^n \times [t_-, t_+]$에서 연속이고 유계이며 $\partial_tw = \operatorname{lap} w + g$의 해이고 $t = t_-$에서 $0$이다. $g$와 그 $x$에 대한 편도함수는 연속이고 유계이다. 시각을 $t_-$만큼 옮겨 [[inhomogeneous-heat-equation-on-rn|ℝⁿ 의 뒤아멜 원리]]의 (2), (4)를 처음 온도 $0$으로 쓰면, $t_- < t \le t_+$에서
$$
\begin{aligned}
&(\eta v)(x, t) \\
&\ = \int_{t_-}^{t}\int_{\mathbb{R}^n} H(x - y, t - s) \\
&\qquad\qquad \cdot g(y, s)\,dy\,ds
\end{aligned}
$$
이다($H$는 열핵). $s < t$일 때 안쪽에서 $y$에 대해 부분적분하면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\begin{aligned}
&-2\int H(x - y, t - s) \\
&\qquad \cdot \operatorname{div}(v\operatorname{grad}\eta)(y, s)\,dy \\
&= -2\int \langle (\operatorname{grad} H)(x - y, t - s), \\
&\qquad\quad \operatorname{grad}\eta(y, s) \rangle\,v(y, s)\,dy
\end{aligned}
$$
이다. $y$로 미분한 $H(x - y, t - s)$의 그래디언트가 $-(\operatorname{grad} H)(x - y, t - s)$이므로 부호가 두 번 바뀌었다. 그러므로
$$
\begin{aligned}
&(\eta v)(x, t) \\
&= \int_{t_-}^{t}\int H(x - y, t - s) \\
&\qquad \cdot \bigl[\eta F_\varepsilon + v(\partial_s\eta + \operatorname{lap}\eta)\bigr]\,dy\,ds \\
&\quad - 2\int_{t_-}^{t}\int \langle (\operatorname{grad} H)(x - y, t - s), \\
&\qquad\qquad \operatorname{grad}\eta \rangle\,v\,dy\,ds
\end{aligned}
$$
이다($\eta$, $v$, $F_\varepsilon$은 $(y, s)$에서의 값이다).

*$\varepsilon \to 0$.* $C(p_0, 2r)$에서 $v \to u$, $F_\varepsilon \to F$가 고르다(매끄럽게 한 함수의 (4)의 (i)). $\int H(x - y, \tau)\,dy = 1$이고 ℝⁿ 의 열핵의 (7)에 의해 $\int |\partial_jH(x - y, \tau)|\,dy = \frac{1}{\sqrt{\pi\tau}}$이며 이것은 $(0, 6r)$에서 적분할 수 있으므로, 양쪽의 극한을 잡으면 위의 식은 $v$, $F_\varepsilon$을 $u$, $F$로 바꾸어도 성립한다. $p = (x, t) \in B(p_0, \frac{r}{2})$에서는 $\eta(p) = 1$이다. 따라서 그곳에서 $u = I_1 + I_2$이고
$$
\begin{aligned}
&I_1(x, t) = \int_0^{6r}\int_{\mathbb{R}^n} H(z, \sigma) \\
&\qquad\qquad \cdot (\eta F)(x - z, t - \sigma)\,dz\,d\sigma
\end{aligned}
$$
이며, $I_2$는 $a = u(\partial_s\eta + \operatorname{lap}\eta)$, $b_j = u\,\partial_j\eta$로 쓴 나머지 항이다. $I_1$은 $y = x - z$, $s = t - \sigma$로 바꾼 것이고, $t - \sigma < t_-$이면 $\eta = 0$이므로 $\sigma$의 범위를 $(0, 6r)$로 두어도 된다.

*$I_1$은 매끄럽다.* $H$는 $\mathbb{R}^n \times (0, 6r)$에서 연속이고 그 위의 적분은 $6r$이다. $\eta F$는 $\mathbb{R}^{n+1}$의 매끄러운 함수로 늘어나고 모든 편도함수가 유계이다. $I_1$은 열린집합 $\mathbb{R}^n \times (0, 6r)$ 위의 적분이고(반복적분의 (2)) 매개변수 $(x, t)$는 $\eta F$에만 들어 있으므로, 매개변수 적분의 (3)을 $w = H$로 쓸 수 있다.

*$I_2$는 매끄럽다.* $a$와 $b_j$는 연속이고, $\eta$가 상수인 두 곳, 곧 $B(p_0, r)$의 안과 $C(p_0, 2r)$의 밖에서 $0$이다. $U = \{q : \frac{3r}{4} < \lVert q - p_0 \rVert < 3r\}$라 하자. $p \in B(p_0, \frac{r}{2})$, $q \in U$이면 $\frac{r}{4} \le \lVert p - q \rVert \le 4r$이다. 열핵은 $t \le 0$에서 $0$으로 늘인 함수이므로 $s \ge t$인 부분을 넣어도 값이 같고
$$
\begin{aligned}
I_2(p) &= \int_U \Bigl(H(p - q)a(q) \\
&\quad - 2\sum_{j=1}^{n} \partial_jH(p - q)b_j(q)\Bigr)\,dq
\end{aligned}
$$
이다. ℝⁿ 의 열핵의 (6)에 의해 $H$는 원점 밖에서 매끄러우므로 그 모든 편도함수는 콤팩트 집합 $\{z : \frac{r}{4} \le \lVert z \rVert \le 4r\}$에서 유계이다. $U$는 유계이고 $a$, $b_j$도 유계이므로 매개변수 적분의 (3)에 의해 $I_2$는 $B(p_0, \frac{r}{2})$에서 매끄럽다.

그러므로 $u$는 $p_0$의 둘레에서 매끄럽고, $p_0$은 아무 점이었다. $u$가 매끄러우므로 $\partial_tv = \operatorname{lap} v + F_\varepsilon$에서 $\varepsilon \to 0$으로 보내면(매끄럽게 한 함수의 (4)의 (ii)) $\partial_tu = \operatorname{lap} u + F$이다.

**3의 증명.** $\bar{u}(x, t) = u(x_0 + \varrho x, t_0 + \varrho^2t)$로 두면 $\bar{u}$는 $\{\lVert x \rVert \le 1\} \times [-1, 0]$을 품는 어떤 열린집합에서 $\partial_t\bar{u} = \operatorname{lap}\bar{u}$의 해이고(ℝⁿ 의 열방정식의 (2)), $\partial_\alpha\bar{u}(0, 0) = \varrho^{|\alpha|_*}\partial_\alpha u(x_0, t_0)$이다. 그래서 $\varrho = 1$, $(x_0, t_0) = (0, 0)$이라 해도 된다. (1)에 의해 $u$는 매끄럽다.

$\beta : \mathbb{R}^n \to [0, 1]$을 $C(0, \frac12)$와 $B(0, \frac34)$의 범프 함수, $\sigma$를 $-\frac34$에서 $-\frac12$까지의 이음 함수라 하고 $\eta(y, s) = \beta(y)\sigma(s)$로 둔다. 이 함수는 $n$만으로 정해 둔다. $\eta u$는 $\mathbb{R}^n \times [-1, 0]$에서 연속이고 유계이며 $t = -1$에서 $0$이고, $\mathbb{R}^n \times (-1, 0)$에서 위의 $g$를 $F_\varepsilon = 0$, $v = u$로 적은 것을 열원으로 하는 방정식의 해이다. (1)의 증명과 같이 뒤아멜 원리와 부분적분을 쓰면, $W = \{(x, t) : \lVert x \rVert < \frac14,\ -\frac14 < t < 0\}$에서
$$
\begin{aligned}
&u(x, t) \\
&= \int_{-1}^{t}\int H(x - y, t - s) \\
&\qquad \cdot (\partial_s\eta + \operatorname{lap}\eta)u\,dy\,ds \\
&\quad - 2\int_{-1}^{t}\int \langle (\operatorname{grad} H)(x - y, t - s), \\
&\qquad\qquad \operatorname{grad}\eta \rangle\,u\,dy\,ds
\end{aligned}
$$
이다. $\eta$의 편도함수가 $0$이 아닌 점 $(y, s)$는 $s \le -\frac12$이거나 $\lVert y \rVert \ge \frac12$이다. 열린집합
$$
\begin{aligned}
U &= \{(y, s) : \lVert y \rVert < 1,\ -1 < s < 0, \\
&\qquad \lVert y \rVert > \tfrac38 \text{ 또는 } s < -\tfrac38\}
\end{aligned}
$$
위의 적분으로 보아도 값이 같고, $(x, t) \in W$, $(y, s) \in U$이면 $(x - y, t - s)$는 콤팩트 집합
$$
\begin{aligned}
E &= \{(z, \tau) : \lVert z \rVert \le \tfrac54,\ |\tau| \le 1, \\
&\qquad \lVert z \rVert \ge \tfrac18 \text{ 또는 } \tau \ge \tfrac18\}
\end{aligned}
$$
에 든다. $E$는 원점을 담지 않으므로 $H$의 모든 편도함수는 $E$에서 유계이고, 그 상한은 $n$과 번호 열만으로 정해진다. $U \subseteq Q$이므로 $U$에서 $|u| \le M$이다. 매개변수 적분의 (3)으로 적분 안에서 미분하면 $W$에서
$$
|\partial_\alpha u(x, t)| \le C_\alpha M
$$
이고 $C_\alpha$는 $E$ 위의 $|\partial_\alpha H|$, $|\partial_\alpha\partial_jH|$의 상한과 $\eta$의 편도함수의 상한과 $U$의 부피로 정해진다. $\partial_\alpha u$는 $(0, 0)$에서 연속이므로 $x = 0$, $t \to 0-$으로 보내면 결론이다.

**2의 증명.** $F_k = \partial_tu_k - \operatorname{lap} u_k$는 연속이므로 (1)의 앞부분에 의해 모든 $\varphi \in C_c^\infty(G)$에서 $\int_G (u_k(\partial_t\varphi + \operatorname{lap}\varphi) + F_k\varphi) = 0$이다. $\varphi$는 콤팩트 집합 밖에서 $0$이고 그 위에서 $u_k \to u$, $F_k \to F$가 고르므로 $u$와 $F$도 같은 식을 만족한다. $u$는 연속이므로 (1)에 의해 매끄러운 해이다.

$F_k = F$라 하고 $K \subseteq G$를 콤팩트 집합이라 하자. 충분히 작은 $\varrho \in (0, 1]$을 잡으면, $K$의 점에서 거리가 $2\varrho$ 이하인 점 전체의 집합 $K'$은 $G$에 포함되는 콤팩트 집합이다. $K$의 점 $(x_0, t_0)$마다 (3)의 $Q$는 $K'$에 포함된다($\varrho^2 \le \varrho$). $u_k - u$는 $\partial_tw = \operatorname{lap} w$의 해이므로 (3)에 의해 $K$에서 $|\partial_\alpha(u_k - u)| \le C_\alpha\varrho^{-|\alpha|_*}\sup_{K'}|u_k - u|$이고 오른쪽은 $0$으로 간다.
:::

## 예시와 반례

:::example[과거 전체에서 유계인 해는 상수이다]
$u$가 $\mathbb{R}^n \times (-\infty, T)$에서 열방정식의 해이고 $|u| \le M$이라 합시다. 어느 점에서나 $\varrho$를 얼마든지 크게 잡아 (3)을 쓸 수 있으므로 $|\partial_ju| \le \frac{C M}{\varrho}$, $|\partial_tu| \le \frac{C'M}{\varrho^2}$이고, $\varrho \to \infty$에서 모두 $0$입니다. 그러므로 $u$는 상수입니다. 미래만 있는 $\mathbb{R}^n \times (0, \infty)$에서는 유계인 해가 얼마든지 있습니다. 끝없이 오래 퍼진 열에는 모양이 남지 않습니다.
:::

:::example[시각에 대해서는 멱급수로 쓸 수 없을 수 있다]
$x_0 \ne 0$일 때 $H(x_0, t)$는 $t \le 0$에서 $0$이고 $t > 0$에서 양수입니다. $H$는 $\mathbb{R}^{n+1} - \{0\}$에서 열방정식의 해이고 (1)대로 매끄럽습니다. 그런데 $t = 0$에서 $t$에 대한 모든 도함수가 $0$이므로, 그 점의 테일러 급수는 영함수이고 $t > 0$에서의 값을 내지 못합니다. 매끄럽다는 결론을 "$t$의 멱급수로 쓸 수 있다"로 바꾸면 틀립니다.
:::

:::counterexample[이동 방정식에는 이런 정리가 없다]
$n = 1$이고 $u(x, t) = |x + t|$라 합시다. 모든 $\varphi \in C_c^\infty(\mathbb{R}^2)$에서 $\int u(\partial_t\varphi - \partial_1\varphi) = 0$입니다. $\partial_t - \partial_1$은 $x + t$가 일정한 직선을 따라 미분하는 것이고 $u$는 그 직선 위에서 상수이기 때문입니다. $u$는 $\partial_tu - \partial_1u = 0$의 적분 꼴을 만족하는 연속함수이지만 $x + t = 0$에서 미분할 수 없습니다. 적분 조건에서 매끄러움이 나오는 것은 퍼지는 항 $\operatorname{lap}$ 덕분입니다.
:::

:::counterexample[안쪽의 매끄러움은 경계까지 이어지지 않는다]
$n = 1$이고 $f(x) = |x|$의 열핵 적분을 $u$라 합시다. $t > 0$에서 매끄럽고 $t = 0$까지 연속이지만, 이계 도함수는 $\partial_1\partial_1u(0, t) = 2\,\mathsf{K}_{4\pi t}(0) = \frac{1}{\sqrt{\pi t}}$로 $t \to 0+$에서 한없이 커집니다. (3)에서 점 $(0, t)$에 쓸 수 있는 $\varrho$가 $\sqrt{t}$보다 작다는 것과 맞습니다.
:::

## 확인 질문

:::check[u 가 G 에서 열방정식의 해이면 ∂₁u 도 해인가?]
그렇습니다. 정의로는 $\partial_1u$의 이계 도함수가 있는지도 알 수 없지만, (1)에 의해 $u$가 매끄러우므로 미분의 순서를 바꾸어 $\partial_t\partial_1u = \partial_1\partial_tu = \partial_1\operatorname{lap} u = \operatorname{lap}\partial_1u$입니다.
:::

:::check[(3)의 Q 가 t₀ 앞의 시각만 담아도 되는 까닭은 무엇인가?]
열핵이 $t \le 0$에서 $0$이기 때문입니다. 시각 $t$의 온도를 둘레의 정보로 적은 식에서 $s > t$인 정보에는 무게 $0$이 곱해집니다. 지금의 온도는 지난 일로 정해집니다.
:::
