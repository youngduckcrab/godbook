---
title: 상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기
title_en: Translation and Mollification of Functions Integrable on Every Box
aliases: [평행이동의 연속, 유계함수를 매끄럽게 하기, continuity of translation, mollification in L1]
kind: lemma
field: real-analysis
msc: ["26B15", "42A85", "35L65"]
level: grad
summary: 상자마다 적분가능한 함수를 조금 평행이동하면 콤팩트 집합 위의 적분으로 잰 차이가 작다는 것을 증명한다. 여기서 매끄러운 핵으로 평균을 낸 함수가 원래 함수로 수렴하고, 볼록함수를 씌운 뒤 평균을 낸 값이 평균에 볼록함수를 씌운 값보다 작지 않다는 것을 얻는다.
requires: [euclidean-metric-on-rn, open-set-in-metric-space, compact-space, continuous-image-of-compact, heine-borel-in-rn, continuous-on-compact-is-uniformly-continuous, integral-over-a-jordan-measurable-set, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, mollification-in-l2, convex-function, slope-inequalities-for-convex-functions, integrable-functions-continuous-in-time]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dense Subsets 소절, 보조정리 sob_denselem2 (sobolev.tex:538–569)"
    checked: original
    note: "출처는 함수를 0 으로 늘인 뒤 매끄러운 함수와 합성곱한 것이 폐포가 콤팩트인 열린집합에서 원래 함수로 수렴한다는 것을 소볼레프 공간에서 말한다. (2)의 (iii)은 도함수가 없고 차이를 절댓값의 적분으로 재는 경우이다. 리만 적분가능한 함수에 맞춘 진술과 (1)–(5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $U \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린집합]]이며, $v : U \to \mathbb{R}$는 $U$에서 상자마다 적분가능하다고 하자. 상자마다 적분가능과 $\mathcal{K}(U)$($U$에 포함되는 콤팩트 조르당 가측 집합 전체)는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. 이때 $v$는 $U$에 포함되는 콤팩트 집합마다 그 위에서 유계이다. 닫힌 공 $C(x, r)$은 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 것이고, 핵 $\varrho_\varepsilon$과 $U_{[\varepsilon]} = \{x \in \mathbb{R}^n : C(x, \varepsilon) \subseteq U\}$는 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이다. 곧 $\varrho_\varepsilon : \mathbb{R}^n \to \mathbb{R}$는 매끄럽고 $0$ 이상이며, $\varrho_\varepsilon(-z) = \varrho_\varepsilon(z)$이고, $C(0, \varepsilon)$ 밖에서 $0$이며, 적분이 $1$이다.

1. (평행이동의 연속) $K \in \mathcal{K}(U)$라 하자. $r > 0$이 $K \subseteq U_{[r]}$을 만족하면 $\lVert z \rVert \le r$인 모든 $z \in \mathbb{R}^n$에서 $\int_K |v(x + z) - v(x)|\,dx$가 정해진다. 그런 $r$이 있고, $z \to 0$일 때
   $$
   \int_K |v(x + z) - v(x)|\,dx \to 0
   $$
   이다.
2. (매끄럽게 하기) $\varepsilon > 0$이고 $x \in U_{[\varepsilon]}$이면 $y$에서의 값이 $\varrho_\varepsilon(x - y)v(y)$인 함수는 $U$에서 절대적분가능하다.
   $$
   v^{[\varepsilon]}(x) = \int_U \varrho_\varepsilon(x - y)v(y)\,dy
   $$
   로 둔다. $v$가 연속이거나 제곱적분가능하면 이것은 그 항목에서 정한 값과 같다.
   - (i) $v^{[\varepsilon]} : U_{[\varepsilon]} \to \mathbb{R}$는 매끄럽고
     $$
     \begin{aligned}
     &\partial_j v^{[\varepsilon]}(x) \\
     &= \int_U (\partial_j\varrho_\varepsilon)(x - y)v(y)\,dy
     \end{aligned}
     $$
     이다. $v^{[\varepsilon]}$은 $v$에 대하여 선형이다.
   - (ii) $C(x, \varepsilon)$의 모든 점에서 $m \le v \le M$이면 $m \le v^{[\varepsilon]}(x) \le M$이다.
   - (iii) $K \in \mathcal{K}(U)$이고 $K \subseteq U_{[\varepsilon]}$이면
     $$
     \begin{aligned}
     &\int_K |v^{[\varepsilon]} - v| \\
     &\le \sup_{\lVert z \rVert \le \varepsilon} \int_K \bigl|v(x + z) \\
     &\qquad\qquad - v(x)\bigr|\,dx
     \end{aligned}
     $$
     이고, 따라서 $\varepsilon \to 0$일 때 $\int_K |v^{[\varepsilon]} - v| \to 0$이다.
3. (볼록함수) $\Psi : \mathbb{R} \to \mathbb{R}$가 [[convex-function|볼록]]이면 $\Psi \circ v$도 상자마다 적분가능하고, $U_{[\varepsilon]}$의 모든 점에서
   $$
   \Psi\bigl(v^{[\varepsilon]}\bigr) \le (\Psi \circ v)^{[\varepsilon]}
   $$
   이다.
4. (일정한 빠르기로 옮겨 가는 함수) $f : \mathbb{R} \to \mathbb{R}$가 유계이고 상자마다 적분가능하며 $c$가 실수이면, $(x, t)$에서의 값이 $f(x - ct)$인 함수는 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 집합 $\mathfrak{B}_\infty$의 원소이다.
5. (첫째 변수로만 매끄럽게 하기) $0 < T \le \infty$이고 $u \in \mathfrak{B}_T$라 하자. 시각마다 단면을 매끄럽게 하여 $E_T$의 점 $(x, t)$에서
   $$
   u^{\varepsilon}(x, t) = \int_{\mathbb{R}} \varrho_\varepsilon(x - y)u(y, t)\,dy
   $$
   로 둔다($n = 1$의 핵). $u^{\varepsilon}$과 $\partial_1 u^{\varepsilon}$은 $E_T$에서 유계이고 연속이다. 또 $0 < T' < T$인 모든 실수 $T'$과 모든 $R > 0$에서, $\varepsilon \to 0$일 때
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |(u^{\varepsilon} - u)(x, t)|\,dx \\
   &\quad \to 0
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number, $U \subseteq \mathbb{R}^n$ open, and let $v : U \to \mathbb{R}$ be integrable on every box in $U$. Integrability on every box and $\mathcal{K}(U)$ (the family of compact Jordan measurable sets contained in $U$) are as in the entry on the integral on an open set. Such $v$ is bounded on every compact set contained in $U$. Closed balls $C(x, r)$ are as in the entry on the Heine–Borel theorem in $\mathbb{R}^n$, and the kernel $\varrho_\varepsilon$ and $U_{[\varepsilon]} = \{x \in \mathbb{R}^n : C(x, \varepsilon) \subseteq U\}$ are as in the entry on mollification in $\mathbf{L}^2$. Thus $\varrho_\varepsilon : \mathbb{R}^n \to \mathbb{R}$ is smooth and nonnegative, $\varrho_\varepsilon(-z) = \varrho_\varepsilon(z)$, it vanishes outside $C(0, \varepsilon)$, and its integral is $1$.

1. (Continuity of translation) Let $K \in \mathcal{K}(U)$. If $r > 0$ satisfies $K \subseteq U_{[r]}$, then $\int_K |v(x + z) - v(x)|\,dx$ is defined for all $z \in \mathbb{R}^n$ with $\lVert z \rVert \le r$. Such $r$ exists, and as $z \to 0$
   $$
   \int_K |v(x + z) - v(x)|\,dx \to 0.
   $$
2. (Mollification) If $\varepsilon > 0$ and $x \in U_{[\varepsilon]}$, then the function with value $\varrho_\varepsilon(x - y)v(y)$ at $y$ is absolutely integrable on $U$. Put
   $$
   v^{[\varepsilon]}(x) = \int_U \varrho_\varepsilon(x - y)v(y)\,dy.
   $$
   If $v$ is continuous or square-integrable, this agrees with the value defined in that entry.
   - (i) The function $v^{[\varepsilon]} : U_{[\varepsilon]} \to \mathbb{R}$ is smooth and
     $$
     \begin{aligned}
     &\partial_j v^{[\varepsilon]}(x) \\
     &= \int_U (\partial_j\varrho_\varepsilon)(x - y)v(y)\,dy.
     \end{aligned}
     $$
     The function $v^{[\varepsilon]}$ is linear in $v$.
   - (ii) If $m \le v \le M$ at all points of $C(x, \varepsilon)$, then $m \le v^{[\varepsilon]}(x) \le M$.
   - (iii) If $K \in \mathcal{K}(U)$ and $K \subseteq U_{[\varepsilon]}$, then
     $$
     \begin{aligned}
     &\int_K |v^{[\varepsilon]} - v| \\
     &\le \sup_{\lVert z \rVert \le \varepsilon} \int_K \bigl|v(x + z) \\
     &\qquad\qquad - v(x)\bigr|\,dx,
     \end{aligned}
     $$
     and hence $\int_K |v^{[\varepsilon]} - v| \to 0$ as $\varepsilon \to 0$.
3. (Convex functions) If $\Psi : \mathbb{R} \to \mathbb{R}$ is convex, then $\Psi \circ v$ is also integrable on every box, and at all points of $U_{[\varepsilon]}$
   $$
   \Psi\bigl(v^{[\varepsilon]}\bigr) \le (\Psi \circ v)^{[\varepsilon]}.
   $$
4. (Functions moving at constant speed) If $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box and $c$ is a real number, then the function with value $f(x - ct)$ at $(x, t)$ is an element of the set $\mathfrak{B}_\infty$ of bounded functions continuous in time.
5. (Mollification in the first variable only) Let $0 < T \le \infty$ and $u \in \mathfrak{B}_T$. Mollify the slice at each time, that is, at the points $(x, t)$ of $E_T$ put
   $$
   u^{\varepsilon}(x, t) = \int_{\mathbb{R}} \varrho_\varepsilon(x - y)u(y, t)\,dy
   $$
   (the kernel for $n = 1$). The functions $u^{\varepsilon}$ and $\partial_1 u^{\varepsilon}$ are bounded and continuous on $E_T$. Moreover, for all real $T'$ with $0 < T' < T$ and all $R > 0$, as $\varepsilon \to 0$
   $$
   \begin{aligned}
   &\sup_{0 \le t \le T'} \int_{-R}^{R} |(u^{\varepsilon} - u)(x, t)|\,dx \\
   &\quad \to 0.
   \end{aligned}
   $$
:::

## 직관

뛰는 곳이 있는 함수를 조금 밀면 뛰는 곳 가까이에서는 값이 크게 달라집니다. 아무리 조금 밀어도 그렇습니다. 그러나 값이 크게 달라지는 자리의 너비는 민 만큼밖에 안 되므로 적분으로 재면 차이가 작습니다. (1)은 이 말이 리만 적분가능한 모든 함수에서 맞다는 것입니다. 연속함수라면 고른 연속에서 바로 나오고, 일반적인 함수는 연속함수로 어림해서 옮깁니다.

$v^{[\varepsilon]}(x)$는 $x$에서 $\varepsilon$ 안쪽에 있는 값들의 가중평균입니다. 평균은 조금씩 민 함수 $v(x - z)$를 가중치 $\varrho_\varepsilon(z)$로 섞은 것이므로, 민 함수들이 $v$에 가까우면 섞은 것도 가깝습니다.

(3)은 평균과 볼록함수의 사이입니다. 두 수의 평균을 제곱하면 제곱의 평균보다 크지 않습니다. 볼록함수의 그래프가 접선처럼 아래에서 받치는 직선 위에 있다는 사실이 이 부등식을 가중평균에서도 보장합니다.

## 증명

:::idea
(1)은 $v$를 콤팩트 집합 밖에서 $0$인 연속함수로 제곱의 적분의 뜻으로 어림한 뒤 코시–슈바르츠 부등식을 쓴다. (2)의 (iii)은 $v^{[\varepsilon]} - v$를 평행이동의 차이의 평균으로 쓰고 적분의 순서를 바꾼다. (3)은 점 $v^{[\varepsilon]}(x)$에서의 받침 직선을 평균한다.
:::

:::hint
$K$의 점에서 $r$ 이하로 떨어진 점은 모두 콤팩트 집합 하나에 든다. 그 집합 밖에서 $v$를 $0$으로 바꾸어도 (1)의 적분은 달라지지 않는다.
:::

:::hint
$\int_U \varrho_\varepsilon(x - y)\,dy = 1$이므로 $v^{[\varepsilon]}(x) - v(x) = \int_U \varrho_\varepsilon(x - y)\bigl(v(y) - v(x)\bigr)\,dy$이다.
:::

:::proof
열린집합 위의 적분의 번호를 "[[integral-on-an-open-set|적분]] (1)", [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 번호를 "제곱 (1)", [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 번호를 "앞 항목 (1)"처럼 적는다. 변수 바꾸기는 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]이고, 평행이동과 가역인 선형사상에는 그 (5)를 쓴다. $v$가 콤팩트 집합 위에서 유계라는 것은 적분 (2)의 (i)이다. $K = \emptyset$이면 모든 적분이 $0$이므로 $K \ne \emptyset$이라 한다.

**(1).** 앞 항목 (1)에 의해 $K \subseteq U_{[r]}$인 $r > 0$이 있다. $\lVert z \rVert \le r$이면 $K + z = \{x + z : x \in K\}$는 $\mathcal{K}(U)$의 원소이고, 변수 바꾸기의 (2)에 의해 $x$에서의 값이 $v(x + z)$인 함수는 $K$ 위에서 리만 적분가능하다. 그래서 (1)의 적분이 정해진다.

$L = \{x + z : x \in K,\ \lVert z \rVert \le r\}$은 콤팩트 집합 $K \times C(0, r)$의 연속인 상이므로 콤팩트이고 $L \subseteq U$이다. 적분 (1)의 (ii)에 의해 $L \subseteq E$인 $E \in \mathcal{K}(U)$가 있다. $E$에서 $v$와 같고 $E$ 밖에서 $0$인 함수를 $v_0 : \mathbb{R}^n \to \mathbb{R}$라 하자. [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (1)에 의해 $v_0$은 $E$를 품는 모든 비퇴화 닫힌 상자에서 적분가능하므로 $\mathbb{R}^n$에서 상자마다 적분가능하고, 제곱 (4)의 (iii)에 의해 제곱적분가능하다.

$\eta > 0$이라 하자. 제곱 (3)에 의해 $\lVert v_0 - \varphi \rVert_{\mathbb{R}^n} < \eta$인 $\varphi \in C_c(\mathbb{R}^n)$이 있다. $x \in K$이고 $\lVert z \rVert \le r$이면 $x$와 $x + z$는 $L$의 점이므로 $v$와 $v_0$의 값이 같다. 코시–슈바르츠 부등식(제곱 (1))을 $K$의 지시함수와의 곱에 쓰고 $\lVert \cdot \rVert_{\mathbb{R}^n}$이 평행이동으로 바뀌지 않는다는 것을 쓰면
$$
\begin{aligned}
&\int_K |v(x + z) - v(x)|\,dx \\
&\quad \le \int_K |v_0(x + z) - \varphi(x + z)|\,dx \\
&\qquad + \int_K |\varphi(x + z) - \varphi(x)|\,dx \\
&\qquad + \int_K |\varphi(x) - v_0(x)|\,dx \\
&\quad \le 2\operatorname{vol}(K)^{1/2}\eta \\
&\qquad + \operatorname{vol}(K)\sup_{x} |\varphi(x + z) - \varphi(x)|
\end{aligned}
$$
이다. $\varphi$는 콤팩트 집합 $M$ 밖에서 $0$이므로, $\varphi(p) \ne \varphi(q)$이면 $p$와 $q$ 가운데 하나는 $M$의 점이다. 따라서 [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 $z \to 0$일 때 마지막 상한은 $0$으로 간다. $\eta$는 임의이므로 (1)이 증명되었다.

**(2)의 앞부분과 (i), (ii).** $x \in U_{[\varepsilon]}$이면 $\varrho_\varepsilon(x - \cdot)$은 $U$에 포함되는 콤팩트 집합 $C(x, \varepsilon)$ 밖에서 $0$인 매끄러운 함수이다. 그래서 $\varrho_\varepsilon(x - \cdot)v$는 상자마다 적분가능하고 콤팩트 집합 밖에서 $0$이며, 적분 (1)의 (ii)와 (5)의 (ii)에 의해 절대적분가능하다.

$x_0 \in U_{[\varepsilon]}$이라 하자. 앞 항목 (1)을 콤팩트 집합 $C(x_0, \varepsilon)$에 쓰면 $C(x_0, \varepsilon + 2r) \subseteq U$인 $r > 0$이 있다. 중심이 $x_0$이고 반지름이 $\varepsilon + 2r$인 열린 공을 $W$라 하면 $v|_W$는 유계이므로 제곱 (4)의 (i)에 의해 $\mathcal{R}^2(W)$의 원소이다. $\lVert x - x_0 \rVert < r$이면 $x \in W_{[\varepsilon]}$이고, $\varrho_\varepsilon(x - \cdot)$이 $W$에 포함되는 콤팩트 집합 밖에서 $0$이므로 $v^{[\varepsilon]}(x)$는 $v|_W$를 앞 항목의 뜻으로 매끄럽게 한 함수의 $x$에서의 값과 같다. 앞 항목 (1)에 의해 이 함수는 매끄럽고 편도함수의 식이 성립한다. 선형성은 적분의 선형성이다.

(ii)는 $m\varrho_\varepsilon(x - y) \le \varrho_\varepsilon(x - y)v(y) \le M\varrho_\varepsilon(x - y)$를 적분한 것이다.

**(2)의 (iii).** $K_\varepsilon = \{x + z : x \in K,\ \lVert z \rVert \le \varepsilon\}$은 $U$에 포함되는 콤팩트 집합이다. 앞 항목 (1)에 의해 $K_\varepsilon \subseteq U_{[s]}$인 $s > 0$이 있고, 그러면 $K \subseteq V$이다. 여기서 $V = U_{[\varepsilon + s]}$이고, $V$는 열린집합이다. $W$를 중심이 $0$이고 반지름이 $\varepsilon + s$인 열린 공이라 하자. $V \times W$의 점 $(x, z)$에서의 값이
$$
\begin{aligned}
&h(x, z) \\
&\quad = \chi_K(x)\varrho_\varepsilon(z)|v(x - z) - v(x)|
\end{aligned}
$$
인 함수를 본다($\chi_K$는 $K$의 지시함수). $(x, z)$를 $(x - z, z)$로 보내는 가역인 선형사상은 $V \times W$를 $U \times W$의 열린 부분집합으로 보낸다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $(y, z)$에서의 값이 $v(y)$인 함수는 $U \times W$에서 상자마다 적분가능하므로, 변수 바꾸기의 (1)에 의해 $(x, z)$에서의 값이 $v(x - z)$인 함수는 $V \times W$에서 상자마다 적분가능하다. 나머지 인수는 곱꼴이므로 $h$도 상자마다 적분가능하다. $x$를 고정하거나 $z$를 고정한 단면도 평행이동과 반전에 의해 상자마다 적분가능하다.

$K_\varepsilon$ 위에서 $|v| \le \beta$라 하면 $0 \le h(x, z) \le 2\beta\chi_K(x)\varrho_\varepsilon(z)$이다. 오른쪽은 $x$를 고정하면 $z$의 함수 $2\beta\varrho_\varepsilon$ 이하이고, $z$를 고정하면 $x$의 함수 $2\beta\sup\varrho_\varepsilon \cdot \chi_K$ 이하이며, 둘의 적분은 유한하다. 반복적분의 (3)에 의해 두 순서 모두 단면 조건을 만족하고, 변수 바꾸기의 (6)의 (ii)로 순서를 바꿀 수 있다.

$x \in K$이면 $v^{[\varepsilon]}(x) - v(x)$는 $y$에서의 값이 $\varrho_\varepsilon(x - y)(v(y) - v(x))$인 함수의 적분이고, 이 함수는 $C(x, \varepsilon)$ 밖에서 $0$이다. $y = x - z$로 바꾸면 그 절댓값은 $\int_W h(x, z)\,dz$ 이하이다. 따라서
$$
\begin{aligned}
&\int_K |v^{[\varepsilon]} - v| \\
&\quad \le \int_W \varrho_\varepsilon(z)\,I(z)\,dz, \\
&I(z) = \int_K |v(x - z) - v(x)|\,dx
\end{aligned}
$$
이다. $\lVert z \rVert \le \varepsilon$일 때 안쪽 적분은 (iii)의 오른쪽 상한 이하이고, $\lVert z \rVert > \varepsilon$이면 $\varrho_\varepsilon(z) = 0$이며, $\int_W \varrho_\varepsilon \le 1$이다. 마지막 문장은 (1)이다.

**(3).** 볼록함수의 [[slope-inequalities-for-convex-functions|기울기 부등식]] (4)에 의해 $\Psi$는 연속이므로 적분 (2)의 (v)에 의해 $\Psi \circ v$는 상자마다 적분가능하다. $x \in U_{[\varepsilon]}$이고 $a = v^{[\varepsilon]}(x)$라 하자. 같은 항목의 (3)에 의해 실수 $m$이 있어 모든 실수 $s$에서 $\Psi(a) + m(s - a) \le \Psi(s)$이다. $s = v(y)$를 넣고 $0$ 이상인 $\varrho_\varepsilon(x - y)$를 곱해 $y$로 적분하면, 일차항의 적분은 $m(v^{[\varepsilon]}(x) - a) = 0$이므로 $\Psi(a) \le (\Psi \circ v)^{[\varepsilon]}(x)$이다.

**(4).** $u(x, t) = f(x - ct)$는 유계이다. $(x, t)$를 $(x - ct, t)$로 보내는 가역인 선형사상은 $G_\infty$를 $G_\infty$로 보내고, $(y, t)$에서의 값이 $f(y)$인 함수는 반복적분의 (4)에 의해 상자마다 적분가능하므로, 변수 바꾸기의 (1)에 의해 $u$는 (가)를 만족한다. 단면은 $f$의 평행이동이므로 (나)도 성립한다. $R > 0$이고 $t_0 \ge 0$일 때 $y = x - ct_0$으로 바꾸면
$$
\begin{aligned}
&\int_{-R}^{R} |u(x, t) - u(x, t_0)|\,dx \\
&= \int_{-R - ct_0}^{R - ct_0} |f(y - z) - f(y)|\,dy, \\
&\qquad z = c(t - t_0)
\end{aligned}
$$
이고, (1)에 의해 $t \to t_0$일 때 $0$으로 간다. 이것이 (다)이다.

**(5).** $|u| \le \beta$라 하자. (2)를 $n = 1$, $U = \mathbb{R}$에서 단면에 쓰면 $|u^{\varepsilon}| \le \beta$이고, $\partial_1 u^{\varepsilon}(x, t) = \int_{\mathbb{R}} \varrho_\varepsilon'(x - y)u(y, t)\,dy$이다. $\psi$가 $\varrho_\varepsilon$이나 $\varrho_\varepsilon'$이고 $w(x, t) = \int_{\mathbb{R}} \psi(x - y)u(y, t)\,dy$라 하자. $\psi$는 $[-\varepsilon, \varepsilon]$ 밖에서 $0$이므로 $|w| \le 2\varepsilon\beta\sup|\psi|$이다. $|x|, |x_0| \le R$이면
$$
\begin{aligned}
&|w(x, t) - w(x_0, t_0)| \\
&\quad \le \sup|\psi'|\,|x - x_0| \cdot \beta\,(2R + 2\varepsilon) \\
&\qquad + \sup|\psi|\,I(t), \\
&I(t) = \int_{-R - \varepsilon}^{R + \varepsilon} |u(y, t) - u(y, t_0)|\,dy
\end{aligned}
$$
이므로 $w$는 $E_T$에서 연속이다.

수렴을 보이자. $0 < \varepsilon \le 1$일 때 $t \in [0, T)$에 대하여
$$
\begin{aligned}
&\omega_\varepsilon(t) \\
&= \sup_{|z| \le \varepsilon} \int_{-R}^{R} |u(x + z, t) - u(x, t)|\,dx
\end{aligned}
$$
로 둔다. (2)의 (iii)에 의해 (5)의 적분은 $\omega_\varepsilon(t)$ 이하이다. $|z| \le 1$이면 두 시각 $t$, $t_0$에서의 안쪽 적분의 차이는 $2\int_{-R-1}^{R+1} |u(y, t) - u(y, t_0)|\,dy$ 이하이므로 $\omega_\varepsilon(t) \le \omega_\varepsilon(t_0) + 2\int_{-R-1}^{R+1} |u(y, t) - u(y, t_0)|\,dy$이다. $\eta > 0$이라 하자. $t_0 \in [0, T']$마다 (1)에 의해 $\omega_\varepsilon(t_0) \le \eta$인 $\varepsilon$이 있고, (다)에 의해 $t_0$을 품는 열린구간의 모든 $t \in [0, T']$에서 마지막 항은 $\eta$ 이하이다. 이런 성질을 갖는 열린구간 $I$와 $\varepsilon$의 쌍, 곧 모든 $t \in I \cap [0, T']$에서 $\omega_\varepsilon(t) \le 2\eta$인 쌍 전체를 보면 그 열린구간들은 콤팩트 집합 $[0, T']$을 덮는다. 유한 개가 덮으므로 그 $\varepsilon$의 최솟값을 $\varepsilon_0$이라 하자. $\omega_\varepsilon(t)$는 $\varepsilon$에 대하여 단조증가이므로, $\varepsilon \le \varepsilon_0$이면 $[0, T']$의 모든 $t$에서 $\omega_\varepsilon(t) \le 2\eta$이다.
:::

## 예시와 반례

:::example[계단을 밀고 매끄럽게 하기]
$n = 1$, $U = \mathbb{R}$이고 $v$가 $x > 0$에서 $1$, $x \le 0$에서 $0$이라 합시다. $K = [-1, 1]$이고 $|z| \le 1$이면 $v(x + z)$와 $v(x)$는 $-z$와 $0$ 사이에서만 다르므로 $\int_K |v(x + z) - v(x)|\,dx = |z|$입니다. $v^{[\varepsilon]}(x) = \int_{-\varepsilon}^{x} \varrho_\varepsilon(z)\,dz$는 $x \le -\varepsilon$에서 $0$, $x \ge \varepsilon$에서 $1$이고 그 사이에서 늘어납니다. 그래서 $\int_K |v^{[\varepsilon]} - v| \le \varepsilon$입니다($\varepsilon \le 1$).
:::

:::example[제곱과 평균]
앞의 $v$에 $\Psi(s) = s^2$을 씁시다. $v^2 = v$이므로 $(\Psi \circ v)^{[\varepsilon]} = v^{[\varepsilon]}$이고, (3)은 $(v^{[\varepsilon]})^2 \le v^{[\varepsilon]}$입니다. $|x| < \varepsilon$에서는 $0 < v^{[\varepsilon]}(x) < 1$이므로 부등호는 진짜이고, 그 밖에서는 등호입니다. 곧 이 부등식의 차이는 뛰는 곳의 둘레에만 남습니다.
:::

:::counterexample[고르게 수렴하지는 않는다]
앞의 $v$에서는 모든 $\varepsilon$에 대하여 $v^{[\varepsilon]}(0) = \frac{1}{2}$이고 $v(0) = 0$입니다. 그래서 $v^{[\varepsilon]}$은 $0$의 둘레에서 $v$로 고르게 수렴하지 않습니다. (2)의 (iii)에서 값의 차이가 아니라 적분을 쓰는 까닭입니다. $0$이 아닌 점에서는 $\varepsilon$이 작아지면 $v^{[\varepsilon]}(x) = v(x)$가 됩니다.
:::

:::counterexample[모든 함수에 통하는 빠르기는 없다]
(1)의 수렴이 얼마나 빠른지는 $v$에 따라 다릅니다. 자연수 $k$에 대하여 $v_k(x) = \sin(kx)$이고 $z = \pi/k$이면 $v_k(x + z) = -v_k(x)$이므로 $\int_0^{2\pi} |v_k(x + z) - v_k(x)|\,dx = 2\int_0^{2\pi} |\sin kx|\,dx = 8$입니다. $k$가 커지면 $z$는 $0$으로 가지만 적분은 그대로입니다. $|v_k| \le 1$이라는 것만으로는 차이를 고르게 누르지 못합니다.
:::

## 확인 질문

:::check[$U = (0, 1)$이고 $v(x) = 1/x$일 때 (1)을 쓸 수 있는가?]
쓸 수 있습니다. $v$는 $U$에서 유계가 아니지만 $U$에 포함되는 닫힌구간마다 연속이므로 상자마다 적분가능합니다. $K$는 $U$에 포함되는 콤팩트 집합이므로 $0$에서 떨어져 있고, $z$가 작으면 $K$를 민 집합도 $U$ 안에 있습니다.
:::

:::check[$\Psi(s) = as + b$이면 (3)의 부등식은 어떻게 되는가?]
등식입니다. $\Psi$와 $-\Psi$가 모두 볼록이므로 (3)을 두 번 쓰면 됩니다. 평균이 선형이고 상수의 평균이 그 상수라는 것에서도 바로 보입니다.
:::
