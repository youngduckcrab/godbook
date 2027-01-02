---
title: 크루제–라비아르 방법의 오차
title_en: Error of the Crouzeix–Raviart Method
aliases: [크루제-라비아르 방법의 오차, 비적합 요소의 오차, 일관성 오차, 압력에 튼튼하지 않은 방법, 압력 강건성, error of the Crouzeix-Raviart method, consistency error of a nonconforming method, pressure robustness, lack of pressure robustness]
kind: theorem
field: partial-differential-equations
msc: ["65N15", "65N30", "76D07"]
level: grad
summary: "해가 경계까지 매끄러우면 크루제–라비아르 요소로 계산한 속도의 기울기와 압력의 오차가 가장 긴 변의 길이에 비례함을 상수까지 적어 증명한다. 속도의 오차의 상한에는 압력의 기울기를 점성계수로 나눈 항이 들어 있으며, 점성이 작을 때 이 항이 실제로 나타난다는 것을 계산으로 보인다."
requires: [crouzeix-raviart-element-for-stokes, mean-value-inequality, vanishing-boundary-values-criterion]
proof: full
sources:
  - ref: apel-kempf-linke-merdon-crouzeix-raviart
    loc: "1절, 식 (1), (2) (p.2), 3절, 보조정리 6, 7 (p.10), 4절, 보조정리 10, 11, 정리 12 (pp.12–16), 5.1절 (pp.17–19)"
    checked: original
    note: "출처는 비적합 요소의 오차를 어림의 오차와 일관성 오차로 나누고 시험함수를 고쳐 압력이 속도의 오차에 섞이지 않게 하는 방법을 다룬다. 식 (1)과 그 뒤에서, 발산을 정확히 지키지 않는 방법의 속도의 오차는 압력의 어림에 기대고 점성이 작아지면 한없이 나빠질 수 있다고 설명한다. (4)가 보이는 현상이다. 참고 '거짓 속도를 없애는 방법'이 출처의 방법이다. 5.1절도 흐름 함수로 정한 해로 정사각형에서 고치지 않은 방법과 고친 방법의 오차를 재며, 예 '답을 아는 문제에서 잰 오차'와 같은 발상이다. 이 항목은 시험함수를 고치지 않은 기본 방법에서, 해가 경계까지 매끄럽다는 가정 아래 상수가 보이는 상한을 따로 증명한다. 진술의 상수와 증명, 예의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, 삼각형 분할 $\mathcal{T}$, $X_h$, $M_h$, $D_h$, $\operatorname{div}_h$, $\Pi$는 [[crouzeix-raviart-element-for-stokes|크루제–라비아르 요소]]의 것이고, $\beta$는 그 (4)의 가정을 만족하는 양수, $\nu > 0$이다. $|\Omega|$는 $\mathcal{T}$의 삼각형의 넓이의 합이다. $h$는 $\mathcal{T}$의 삼각형의 변 가운데 가장 긴 것의 길이이고, $\theta \in (0, \tfrac{\pi}{2})$는 모든 삼각형의 모든 각이 $\theta$ 이상인 수이다.

**해에 대한 가정.** $U$는 $\overline{\Omega}$를 포함하는 열린집합이고 $u : U \to \mathbb{R}^2$는 두 번, $p : U \to \mathbb{R}$는 한 번 연속미분가능하다. $\Omega$에서 $\operatorname{div}u = 0$이고 $\partial\Omega$에서 $u = 0$이며 $\int_\Omega p = 0$이다.
$$
f = -\nu\operatorname{lap}u + \operatorname{grad}p
$$
로 둔다. 모든 $x \in \overline{\Omega}$에서
$$
\begin{aligned}
\Bigl(\sum_{i,j,k}(\partial_k\partial_ju_i(x))^2\Bigr)^{1/2} &\le M_2, \\
|\operatorname{grad}p(x)| &\le M_1
\end{aligned}
$$
이라 하고 $S = \nu M_2 + \sqrt2M_1$로 쓴다. $(u_h, p_h) \in X_h \times M_h$는 $F(v) = \sum_K\int_{K^\circ}\langle f, v_K \rangle$에 대한 그 항목의 (5)의 해이다. $\lVert Du - D_hu_h \rVert^2$은 $\int_{K^\circ}|Du - D(u_h)_K|^2$을 $K$에 걸쳐 더한 것이다.

다음이 성립한다.

1. (**속도의 오차**)
   $$
   \begin{aligned}
   &\lVert Du - D_hu_h \rVert \\
   &\quad \le h|\Omega|^{1/2}\Bigl(M_2 + \frac{S}{2\nu(\sin\theta)^2}\Bigr)
   \end{aligned}
   $$
   이다.
2. (**압력의 오차**)
   $$
   \begin{aligned}
   &\lVert p - p_h \rVert \\
   &\quad \le h|\Omega|^{1/2}\Bigl(M_1 + \frac{S}{\beta(\sin\theta)^2}\Bigr)
   \end{aligned}
   $$
   이다.
3. (**일관성 오차**) 모든 $v \in X_h$에서
   $$
   \begin{aligned}
   &\bigl|\nu\langle Du, D_hv \rangle - \langle p, \operatorname{div}_hv \rangle \\
   &\qquad - F(v)\bigr| \\
   &\quad \le \frac{h|\Omega|^{1/2}S}{2(\sin\theta)^2}\lVert D_hv \rVert
   \end{aligned}
   $$
   이다. 여기서 $\langle Du, D_hv \rangle$과 $\langle p, \operatorname{div}_hv \rangle$은 삼각형마다의 적분의 합이다.
4. (**압력이 속도에 섞인다**) $u = 0$이면, 곧 $f = \operatorname{grad}p$이면, $\nu$에 따르지 않는 $w \in X_h$와 $\pi \in M_h$가 있어 모든 $\nu > 0$에서 $u_h = \nu^{-1}w$, $p_h = \pi$이다. $w \ne 0$인 예가 있다.
:::

:::english
Let $\Omega$, $\mathcal{T}$, $X_h$, $M_h$, $D_h$, $\operatorname{div}_h$ and $\Pi$ be as in the entry on the Crouzeix–Raviart element, $\beta > 0$ a constant as in its part (4), and $\nu > 0$. Let $|\Omega|$ be the sum of the areas of the triangles, $h$ the length of the longest edge in $\mathcal{T}$, and $\theta \in (0, \tfrac{\pi}{2})$ a lower bound for all angles of all triangles.

**Assumption on the solution.** Let $U$ be an open set containing $\overline{\Omega}$, $u : U \to \mathbb{R}^2$ twice and $p : U \to \mathbb{R}$ once continuously differentiable, with $\operatorname{div}u = 0$ in $\Omega$, $u = 0$ on $\partial\Omega$ and $\int_\Omega p = 0$. Put $f = -\nu\operatorname{lap}u + \operatorname{grad}p$. On $\overline{\Omega}$ let $(\sum_{i,j,k}(\partial_k\partial_ju_i)^2)^{1/2} \le M_2$ and $|\operatorname{grad}p| \le M_1$, and write $S = \nu M_2 + \sqrt2M_1$. Let $(u_h, p_h)$ be the solution in part (5) of that entry for $F(v) = \sum_K\int_{K^\circ}\langle f, v_K \rangle$. The number $\lVert Du - D_hu_h \rVert^2$ is the sum over $K$ of $\int_{K^\circ}|Du - D(u_h)_K|^2$.

1. (Velocity error) $\lVert Du - D_hu_h \rVert \le h|\Omega|^{1/2}\bigl(M_2 + \frac{S}{2\nu(\sin\theta)^2}\bigr)$.
2. (Pressure error) $\lVert p - p_h \rVert \le h|\Omega|^{1/2}\bigl(M_1 + \frac{S}{\beta(\sin\theta)^2}\bigr)$.
3. (Consistency error) For all $v \in X_h$, $|\nu\langle Du, D_hv \rangle - \langle p, \operatorname{div}_hv \rangle - F(v)| \le \frac{h|\Omega|^{1/2}S}{2(\sin\theta)^2}\lVert D_hv \rVert$, where the two inner products are sums of integrals over the triangles.
4. (The pressure pollutes the velocity) If $u = 0$, that is $f = \operatorname{grad}p$, there are $w \in X_h$ and $\pi \in M_h$ independent of $\nu$ with $u_h = \nu^{-1}w$ and $p_h = \pi$ for all $\nu > 0$. There are examples with $w \ne 0$.
:::

## 직관

어림 공간이 원래 공간의 부분공간이면 참해를 어림 방정식에 넣어도 정확히 맞습니다. 크루제–라비아르 요소는 변에서 벌어져 있으므로 그렇지 않습니다. 참해를 넣고 삼각형마다 부분적분하면 변마다 적분이 하나씩 남습니다. 그 적분은 변을 누르는 힘에 시험함수가 벌어진 만큼을 곱한 것입니다.

다행히 벌어진 만큼의 평균은 변마다 $0$입니다. 평균이 $0$인 함수에 상수를 곱해 적분하면 $0$이므로, 힘에서 상수를 빼도 적분이 그대로입니다. 남는 것은 힘이 변을 따라 변한 만큼이고 그 크기는 $h$의 배수입니다. 이것이 (3)입니다. 가운데 점에서만 이었는데도 방법이 통하는 까닭이 여기에 있습니다.

(1)의 상한에는 $S/\nu$, 곧 $M_2 + \sqrt2M_1/\nu$가 들어 있습니다. 둘째 항은 속도와 상관없는 압력의 기울기를 작은 점성으로 나눈 것입니다. 실제 유체에서 힘에 기울기를 더하면 압력만 바뀌고 속도는 그대로입니다. 그런데 이 방법에서는 시험함수가 벌어져 있어서 기울기인 힘이 속도를 조금 밉니다. (4)는 이것이 어림이 거칠어서 생긴 항이 아니라 실제로 일어나는 일임을 보입니다.

해가 경계까지 두 번 연속미분가능하다는 것은 가정입니다. 다각형에는 모서리가 있고, $f$가 매끄러워도 모서리에서 해의 이계도함수가 유계가 아닐 수 있습니다. 그때 이 정리는 오차에 대해 말하지 않습니다.

## 증명

:::idea
어림의 오차는 $\Pi u$로 재고, $\Pi u - u_h$는 일관성 오차만으로 눌린다. $D_h\Pi u$가 $Du$의 삼각형마다의 평균이고 두 함수의 발산이 모두 $0$이라서 압력의 항이 사라지기 때문이다.
:::

:::hint
삼각형 $K$의 가장 긴 변의 길이를 $h_K$라 하면 $|K| \ge \tfrac12h_K^2(\sin\theta)^2$이다.
:::

:::hint
$\sigma = \nu Du - pI$로 두고 삼각형마다 $\int_{K^\circ}\langle \sigma, Dv_K \rangle$을 부분적분하라. 변 $e$에서는 $v_K$에서 가운데 점의 값을 빼도 합이 바뀌지 않는다.
:::

:::proof
행렬의 노름은 성분의 제곱합의 제곱근이다. $I$는 단위행렬이고 $\sigma = \nu Du - pI$로 둔다. $K$의 두 점을 잇는 선분은 $K$에 들고 그 위에서 $\sigma$의 도함수는 $S$로 눌리므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (2)에 의해 $x, y \in K$이면
$$
\begin{aligned}
|\sigma(x) - \sigma(y)| &\le S|x - y|, \\
|Du(x) - Du(y)| &\le M_2|x - y|, \\
|p(x) - p(y)| &\le M_1|x - y|
\end{aligned}
$$
이다. 삼각형 $K$의 가장 긴 변의 길이를 $h_K$, 그 양 끝의 각을 $\alpha$, $\beta'$, 나머지 각을 $\gamma$라 하자. 사인법칙에 의해 한 변의 길이가 $h_K\sin\beta'/\sin\gamma$이므로
$$
|K| = \frac{h_K^2\sin\alpha\sin\beta'}{2\sin\gamma} \ge \frac{h_K^2(\sin\theta)^2}{2}
$$
이다. $\alpha$와 $\beta'$은 가장 긴 변에 붙은 각이라 $\tfrac{\pi}{2}$보다 작으므로 사인이 $\sin\theta$ 이상이다.

**(3).** $v \in X_h$라 하자. $K$에서 $\sigma$의 $i$번째 행을 $\sigma_i$라 하면 $\operatorname{div}\sigma_i = \nu\operatorname{lap}u_i - \partial_ip = -f_i$이고
$$
\begin{aligned}
&\langle \sigma, Dv_K \rangle \\
&\quad = \nu\langle Du, Dv_K \rangle - p\operatorname{div}v_K
\end{aligned}
$$
이다. 크루제–라비아르 요소의 (1)을 벡터장 $(v_K)_i\sigma_i$의 성분에 쓰고 $i$에 대해 더하면
$$
\begin{aligned}
&\int_{K^\circ}\langle \sigma, Dv_K \rangle - \int_{K^\circ}\langle f, v_K \rangle \\
&\quad = \sum_{i=1}^{3}\int_{e_i}\langle \sigma\hat{n}_i, v_K \rangle
\end{aligned}
$$
이다. $K$에 걸쳐 더한다. 안쪽 변의 두 삼각형에서 $\hat{n}_i$는 반대 방향이고 $\sigma$와 가운데 점의 값 $v_K(m_i)$는 같다. $\partial\Omega$의 변에서는 $v_K(m_i) = 0$이다. 따라서 $v_K$를 $v_K - v_K(m_i)$로 바꾸어도 전체 합은 그대로이다. 또 $v_K - v_K(m_i)$의 $e_i$ 위의 평균은 $0$이므로 $\sigma$를 $\sigma - \sigma(m_i)$로 바꾸어도 된다. $e_i$의 점 $x$에서
$$
\begin{aligned}
&|\sigma(x) - \sigma(m_i)|\,|v_K(x) - v_K(m_i)| \\
&\quad \le S|Dv_K|\,|x - m_i|^2
\end{aligned}
$$
이고 $\int_{e_i}|x - m_i|^2 = \tfrac{|e_i|^3}{12}$이므로 $K$의 세 변의 몫의 합은 $\tfrac14h_K^3S|Dv_K|$ 이하이다. 이것은 $\frac{h_K|K|}{2(\sin\theta)^2}S|Dv_K|$ 이하이고, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
\sum_K|K||Dv_K| &\le \Bigl(\sum_K|K|\Bigr)^{1/2}\lVert D_hv \rVert \\
&= |\Omega|^{1/2}\lVert D_hv \rVert
\end{aligned}
$$
이므로 (3)이 나온다.

**(1).** 절댓값 안의 수를 $E(v)$로 쓰고 $\kappa = \frac{h|\Omega|^{1/2}S}{2(\sin\theta)^2}$으로 둔다. $u_h$의 식을 빼면 모든 $v \in X_h$에서
$$
\begin{aligned}
&\nu\langle Du - D_hu_h, D_hv \rangle \\
&\quad - \langle p - p_h, \operatorname{div}_hv \rangle = E(v)
\end{aligned} \qquad (\mathrm{B})
$$
이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $u$의 성분은 $\mathbf{H}^1_0(\Omega)$의 원소를 주고 약한 도함수는 보통의 도함수이므로 $\Pi u$가 정해진다. $D(\Pi u)_K$는 $Du$의 $K$ 위의 평균이므로 $Du - D_h\Pi u$는 삼각형마다 상수인 행렬과 직교하고, $K$의 점에서 $|Du - D(\Pi u)_K| \le M_2h_K$이다.

$w = \Pi u - u_h$로 둔다. $\operatorname{div}(\Pi u)_K$는 $\operatorname{div}u$의 평균이라 $0$이고 $\operatorname{div}(u_h)_K = 0$이므로 $\operatorname{div}_hw = 0$이다. (B)에 $v = w$를 넣으면
$$
\begin{aligned}
\nu\lVert D_hw \rVert^2 &= \nu\langle Du - D_hu_h, D_hw \rangle \\
&= E(w) \le \kappa\lVert D_hw \rVert
\end{aligned}
$$
이므로 $\lVert D_hw \rVert \le \kappa/\nu$이다. 삼각부등식으로
$$
\lVert Du - D_hu_h \rVert \le hM_2|\Omega|^{1/2} + \frac{\kappa}{\nu}
$$
이다.

**(2).** $\overline{p}_K$를 $p$의 $K$ 위의 평균이라 하면 $\overline{p} = (\overline{p}_K) \in M_h$이고 $\lVert p - \overline{p} \rVert \le hM_1|\Omega|^{1/2}$이다. $\operatorname{div}_hv$는 삼각형마다 상수이므로 (B)에서 $p$를 $\overline{p}$로, $Du$를 $D_h\Pi u$로 바꾸어도 된다. 따라서 $\lVert D_hv \rVert \le 1$이면
$$
\begin{aligned}
&\langle \overline{p} - p_h, \operatorname{div}_hv \rangle \\
&\quad = \nu\langle D_hw, D_hv \rangle - E(v) \le 2\kappa
\end{aligned}
$$
이다. 크루제–라비아르 요소의 (4)에 의해 $\beta\lVert \overline{p} - p_h \rVert \le 2\kappa$이고, 삼각부등식을 쓴다.

**(4).** $F$는 $\nu$에 따르지 않는다. $\nu = 1$일 때의 해를 $(w, \pi)$라 하면 $(\nu^{-1}w, \pi)$가 $\nu$일 때의 두 식을 만족하고 해는 하나뿐이다. $\Omega = (0, 1)^2$을 대각선으로 나눈 삼각형 두 개와 $p = x_1 - \tfrac12$, $f = (1, 0)$을 보자. 대각선의 가운데 점에서 $1$이고 나머지 변의 가운데 점에서 $0$인 $\varphi$의 기울기의 제곱은 $8$이고 $\int\varphi = \tfrac13$이다. $v = (\varphi, \varphi)$는 두 삼각형에서 발산이 $0$이므로 $\nu = 1$에서
$$
\langle D_hw, D_hv \rangle = F(v) = \frac13 \ne 0
$$
이고 $w \ne 0$이다.
:::

## 예시와 반례

:::example[답을 아는 문제에서 잰 오차]
$\Omega = (0, 1)^2$에서 $q(s) = s^2(1 - s)^2$, $u = (q(x_1)q'(x_2), -q'(x_1)q(x_2))$, $p = x_1^3 - \tfrac14$로 둡니다. $\lVert Du \rVert = 0.0571$이고 $\lVert p \rVert = 0.283$입니다. 한 변에 $N$개씩 나눈 칸마다 대각선을 그은 분할에서 계산한 오차입니다(반올림). 속도는 $\lVert Du - D_hu_h \rVert$, 압력은 $\lVert p - p_h \rVert$입니다.

| $N$ | 속도, $\nu = 1$ | 압력, $\nu = 1$ | 속도, $\nu = 10^{-2}$ | 압력, $\nu = 10^{-2}$ |
|---|---|---|---|---|
| $4$ | $0.0827$ | $0.0876$ | $7.89$ | $0.0876$ |
| $8$ | $0.0464$ | $0.0433$ | $4.48$ | $0.0431$ |
| $16$ | $0.0243$ | $0.0209$ | $2.35$ | $0.0208$ |
| $32$ | $0.0123$ | $0.0102$ | $1.20$ | $0.0101$ |

$N$을 두 배로 하면 네 열이 모두 약 반으로 줄어 $h$에 비례합니다. 그러나 $\nu = 10^{-2}$에서는 속도의 오차가 $N = 32$일 때도 참값의 크기 $0.0571$의 스무 배를 넘습니다. 압력의 오차는 $\nu$에 거의 따르지 않습니다.
:::

:::counterexample[움직이지 않아야 할 유체]
같은 분할에서 $u = 0$, $f = \operatorname{grad}(x_1^3)$로 둡니다. 참해는 멈춘 유체이고 힘은 모두 압력이 받습니다. $\nu = 1$로 계산하면 $\lVert D_hu_h \rVert$는 $N = 4, 8, 16$에서 $0.0790$, $0.0448$, $0.0235$입니다. (4)에 의해 $\nu = 10^{-2}$이면 정확히 백 배입니다. 위 표의 셋째 열은 거의 모두 이 거짓 속도입니다.
:::

:::remark[거짓 속도를 없애는 방법]
$F(v)$를 셈할 때 $v$ 대신, 변마다 법선 성분이 이어지고 발산이 같은 함수로 고친 것을 넣으면 기울기인 힘이 발산이 $0$인 시험함수를 밀지 않습니다. 그러면 속도의 오차에서 $M_1/\nu$의 항을 없앨 수 있습니다. 행렬은 그대로이고 오른쪽만 바뀝니다. 이 항목에서는 증명하지 않습니다.
:::

## 확인 질문

:::check[$u$가 $\Omega$의 모든 점에서 일차식의 꼴로만 변하면 $M_2 = 0$이다. 이때 $u$는 무엇인가?]
이계도함수가 모두 $0$이면 $u$는 $\Omega$의 연결 조각마다 일차식입니다. 연결 조각은 유계이고 그 경계에서 $u = 0$입니다. 일차식은 선분 위에서 두 끝의 값으로 정해지므로 안의 점을 지나는 선분의 두 끝이 경계에 있으면 $0$입니다. 따라서 $u = 0$이고 (4)의 경우입니다.
:::

:::check[삼각형이 점점 납작해지는 분할의 열에서 (1)은 오차가 $0$으로 간다고 말하는가?]
일반으로는 말하지 않습니다. $\theta$를 작게 잡아야 하므로 $h/(\sin\theta)^2$이 $0$으로 가지 않을 수 있습니다. 하한-상한 조건의 상수는 삼각형의 모양에 상관없이 $\beta$ 이상이지만, (3)의 증명에서 $h_K^2$을 $|K|$로 누를 때 각을 썼습니다.
:::
