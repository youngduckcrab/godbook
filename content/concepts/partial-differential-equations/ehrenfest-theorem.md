---
title: 에렌페스트 정리
title_en: Ehrenfest's Theorem
aliases: [에렌페스트의 정리, 평균의 운동방정식, 고전적 극한, 파동묶음의 중심의 운동, Ehrenfest theorem, motion of expectation values]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "81Q20"]
level: grad
summary: 슈뢰딩거 방정식의 해에서 위치의 평균을 시각으로 미분하면 운동량의 평균이고, 운동량의 평균을 미분하면 힘의 평균이다. 힘의 평균은 평균 위치에서의 힘과 일반적으로 다르며, 그 차이를 파동묶음의 폭으로 어림한다. 위치의 이차 모멘트가 유한하게 남는다는 것도 증명한다.
requires: [kato-rellich-theorem, unitary-group-of-a-self-adjoint-operator, multiplication-by-unbounded-functions-in-l2, complex-l2-and-sobolev-spaces, sobolev-spaces-on-rn-by-fourier, fourier-transform-on-l2-of-rn, uncertainty-principle-in-l2, particle-in-a-uniform-field, taylor-theorem]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[10.1], [10.2], 식 (10.1), (10.2), (10.9)–(10.15), pp. 51–52"
    checked: original
    note: "위치와 속도의 평균이 만족하는 식을 견주었다. 출처는 교환자로 계산하며 자기장이 있는 경우까지 적는다. 힘이 일정하면 평균이 고전역학의 식을 정확히 만족한다는 말(식 (10.15))은 (3)의 일차식인 경우와 예시 '고른 힘'에 해당한다. 무게를 자른 함수로 정의역을 확인하는 증명과 (4)의 어림은 이 사이트에서 썼다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "§6.3, §6.4, 식 (6.11), (6.17), (6.20), pp. 50–52"
    checked: original
    note: "관측량의 평균을 이차형식 (6.17)로 정한다. 퍼텐셜이 한 좌표에 따라 바뀌지 않으면 그 방향의 운동량의 평균이 보존된다는 (6.11)은 (2)의 둘째 식에서 오른쪽이 0 인 경우이고, 출처는 라그랑지안의 대칭에 관한 일반 정리에서 얻는다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "5장, Time evolution of the oscillator, 식 (80), (81), p. 98"
    checked: original
    note: "하이젠베르크 표현의 운동방정식으로 자리와 운동량의 연산자가 만족하는 식을 적는다. 평균을 취하면 (2)의 두 식이 된다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V : \mathbb{R}^n \to \mathbb{R}$는 연속미분가능하고 $V$와 $\partial_1V, \dots, \partial_nV$가 유계이다. $A = -\frac{1}{2}\operatorname{lap} + V$는 정의역이 $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$인 [[kato-rellich-theorem|자기수반작용소]]이다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$이고 $P_ju = -i\mathsf{D}_ju$이며, $gu$는 [[multiplication-by-unbounded-functions-in-l2|함수를 𝐋² 에서 곱한 것]]이다. $u_0 \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$이고 $\lVert u_0 \rVert = 1$이며 $\lVert x \rVert u_0$이 $\mathbf{L}^2$에 있다고 하고, $u(t) = e^{-itA}u_0$이라 하자.

다음이 성립한다.

1. (**모멘트가 남는다**) 모든 $t \in \mathbb{R}$에서 $\lVert x \rVert u(t)$가 $\mathbf{L}^2$에 있고
   $$
   \begin{aligned}
   &\bigl\lVert \lVert x \rVert u(t) \bigr\rVert \\
   &\quad \le \bigl\lVert \lVert x \rVert u_0 \bigr\rVert + \Bigl|\int_0^t\lVert \mathsf{D}u(s) \rVert\,ds\Bigr|
   \end{aligned}
   $$
   이다.
2. (**에렌페스트 정리**) $\overline{x}_j(t) = \langle x_ju(t), u(t) \rangle$와 $\overline{p}_j(t) = \langle P_ju(t), u(t) \rangle$는 실수값 C¹ 함수이고
   $$
   \begin{aligned}
   \overline{x}_j'(t) &= \overline{p}_j(t), \\
   \overline{p}_j'(t) &= -\langle (\partial_jV)u(t), u(t) \rangle
   \end{aligned}
   $$
   이다.
3. (**평균 위치의 힘과 같은 경우**) $W : \mathbb{R}^n \to \mathbb{R}$가 차수가 $2$ 이하인 다항식이고, $z \in \mathbf{L}^2$이 $\lVert z \rVert = 1$이며 $\lVert x \rVert z$가 $\mathbf{L}^2$에 있으면, $\overline{x}_j = \langle x_jz, z \rangle$이고 $\overline{x} = (\overline{x}_1, \dots, \overline{x}_n)$일 때
   $$
   \langle (\partial_jW)z, z \rangle = \partial_jW(\overline{x})
   $$
   이다.
4. (**평균 위치의 힘과의 차이**) $\overline{x}(t)$와 $\overline{p}(t)$는 (2)의 함수를 성분으로 하고
   $$
   \varsigma(t) = \bigl\lVert \lVert x - \overline{x}(t) \rVert u(t) \bigr\rVert
   $$
   라 하자.
   - (i) 실수 $L$이 모든 $x$, $y$에서 $\lVert \operatorname{grad}V(x) - \operatorname{grad}V(y) \rVert \le L\lVert x - y \rVert$를 만족하면 $\lVert \overline{p}'(t) + \operatorname{grad}V(\overline{x}(t)) \rVert \le L\,\varsigma(t)$이다.
   - (ii) $n = 1$이고 $V$가 세 번 연속미분가능하며 $|V'''| \le K$이면 $|\overline{p}'(t) + V'(\overline{x}(t))| \le \frac{K}{2}\varsigma(t)^2$이다.
:::

:::english
$V : \mathbb{R}^n \to \mathbb{R}$ is continuously differentiable and $V$, $\partial_1V, \dots, \partial_nV$ are bounded. $A = -\frac{1}{2}\operatorname{lap} + V$ is the self-adjoint operator with domain $\mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $P_ju = -i\mathsf{D}_ju$, and $gu$ is the product by a function in $\mathbf{L}^2$. Let $u_0 \in \mathbf{H}^2(\mathbb{R}^n; \mathbb{C})$, $\lVert u_0 \rVert = 1$, let $\lVert x \rVert u_0$ be in $\mathbf{L}^2$, and put $u(t) = e^{-itA}u_0$.

The following hold.

1. (**The moment remains finite**) For every $t \in \mathbb{R}$ the product $\lVert x \rVert u(t)$ is in $\mathbf{L}^2$ and
   $$
   \begin{aligned}
   &\bigl\lVert \lVert x \rVert u(t) \bigr\rVert \\
   &\quad \le \bigl\lVert \lVert x \rVert u_0 \bigr\rVert + \Bigl|\int_0^t\lVert \mathsf{D}u(s) \rVert\,ds\Bigr| .
   \end{aligned}
   $$
2. (**Ehrenfest's theorem**) $\overline{x}_j(t) = \langle x_ju(t), u(t) \rangle$ and $\overline{p}_j(t) = \langle P_ju(t), u(t) \rangle$ are real-valued C¹ functions and
   $$
   \begin{aligned}
   \overline{x}_j'(t) &= \overline{p}_j(t), \\
   \overline{p}_j'(t) &= -\langle (\partial_jV)u(t), u(t) \rangle .
   \end{aligned}
   $$
3. (**When the force is the one at the mean position**) Let $W : \mathbb{R}^n \to \mathbb{R}$ be a polynomial of degree at most $2$, $z \in \mathbf{L}^2$, $\lVert z \rVert = 1$ and $\lVert x \rVert z$ in $\mathbf{L}^2$. With $\overline{x}_j = \langle x_jz, z \rangle$ and $\overline{x} = (\overline{x}_1, \dots, \overline{x}_n)$,
   $$
   \langle (\partial_jW)z, z \rangle = \partial_jW(\overline{x}) .
   $$
4. (**Difference from the force at the mean position**) Let $\overline{x}(t)$ and $\overline{p}(t)$ have the functions of (2) as components and
   $$
   \varsigma(t) = \bigl\lVert \lVert x - \overline{x}(t) \rVert u(t) \bigr\rVert .
   $$
   - (i) If a real $L$ satisfies $\lVert \operatorname{grad}V(x) - \operatorname{grad}V(y) \rVert \le L\lVert x - y \rVert$ for all $x$, $y$, then $\lVert \overline{p}'(t) + \operatorname{grad}V(\overline{x}(t)) \rVert \le L\,\varsigma(t)$.
   - (ii) If $n = 1$, $V$ is three times continuously differentiable and $|V'''| \le K$, then $|\overline{p}'(t) + V'(\overline{x}(t))| \le \frac{K}{2}\varsigma(t)^2$.
:::

## 직관

질량이 $1$인 고전 입자는 $X' = P$, $P' = -\operatorname{grad}V(X)$를 따릅니다. (2)는 파동함수의 평균이 거의 같은 식을 만족한다고 말합니다. 다른 점은 힘입니다. 평균이 느끼는 것은 평균 위치의 힘 $-\operatorname{grad}V(\overline{x})$가 아니라 파동이 퍼져 있는 모든 곳의 힘의 평균입니다.

파동묶음이 좁으면 퍼져 있는 곳의 힘이 거의 같으므로 두 힘이 비슷합니다. 일차원에서 차이가 폭의 제곱으로 눌리는 것은, 평균 위치에서 왼쪽과 오른쪽의 일차 오차가 지워지기 때문입니다. 파동묶음이 넓게 퍼지거나 둘로 갈라지면 평균은 고전적인 길과 상관없는 곳을 지나갑니다. 그래서 이 정리만으로 "큰 물체는 고전역학을 따른다"고 말할 수는 없습니다. 폭이 오랫동안 좁게 남는다는 것을 따로 알아야 합니다.

계산의 핵심은 $x_j$와 $P_j$를 바꾸어 곱할 때 남는 항입니다. 그러나 $x_j$를 곱하는 것은 유계가 아니어서 $x_ju(t)$가 제곱적분가능한지부터 물어야 합니다. (1)이 그 대답이고, 속도가 유한하면 파동이 유한한 시간에 아주 멀리 갈 수 없다는 뜻입니다.

## 증명

:::idea
유계인 무게 $g$에서 $\langle gu(t), u(t) \rangle$를 미분하면 $\operatorname{Re}\langle P_ku, (\partial_kg)u \rangle$의 합이 나온다. $x_j$와 $\lVert x \rVert^2$을 유계인 함수로 자른 것에 쓰고 자르는 자리를 멀리 보낸다.
:::

:::hint
$q_m(x) = \dfrac{\lVert x \rVert^2}{1 + \lVert x \rVert^2/m}$이면 $\lVert \operatorname{grad}q_m \rVert \le 2\sqrt{q_m}$이다.
:::

:::hint
$\overline{p}_j$의 미분에서는 $\langle A_0u, P_ju \rangle$가 실수라는 것과 $V u$의 곱의 미분법을 써라.
:::

:::proof
$A_0 = -\frac{1}{2}\operatorname{lap}$이라 한다. $u_0 \in D(A)$이므로 [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (5)의 (iii)에 의해 $u$는 $\mathbf{L}^2$의 C¹ 함수이고 $iu' = Au$이다. $Au(t) = e^{-itA}Au_0$은 연속이고 $V$가 유계이므로 $A_0u(t)$도 연속이다. 따라서 $u$는 $\mathbf{H}^2$의 노름으로 연속이고, [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (1)과 (2)에 의해 $\mathsf{D}_ku(t)$도 연속이다.

**유계인 무게.** $g : \mathbb{R}^n \to \mathbb{R}$가 연속미분가능하고 $g$와 $\partial_kg$가 유계라 하자. $\langle gu, Vu \rangle$는 실수이고, [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (ii)와 (7)의 (iv)에 의해
$$
\begin{aligned}
&\langle A_0u, gu \rangle = \frac{1}{2}\sum_{k=1}^{n}\langle \mathsf{D}_ku, \mathsf{D}_k(gu) \rangle \\
&\quad = \frac{1}{2}\sum_{k=1}^{n}\bigl(\langle \mathsf{D}_ku, g\mathsf{D}_ku \rangle \\
&\qquad + \langle \mathsf{D}_ku, (\partial_kg)u \rangle\bigr)
\end{aligned}
$$
이며 첫째 항들은 실수이다. 그러므로
$$
\begin{aligned}
&\frac{d}{dt}\langle gu, u \rangle \quad (\ast) \\
&\quad = 2\operatorname{Re}\langle -iAu, gu \rangle \\
&\quad = 2\operatorname{Im}\langle Au, gu \rangle \\
&\quad = \sum_{k=1}^{n}\operatorname{Re}\langle P_ku, (\partial_kg)u \rangle
\end{aligned}
$$
이다. 마지막 등식에는 $\operatorname{Im}\langle \mathsf{D}_ku, y \rangle = \operatorname{Re}\langle -i\mathsf{D}_ku, y \rangle$를 썼다.

**(1).** $q_m(x) = \lVert x \rVert^2(1 + \lVert x \rVert^2/m)^{-1}$은 유계이고
$$
\operatorname{grad}q_m(x) = \frac{2x}{(1 + \lVert x \rVert^2/m)^2}
$$
이므로 $\lVert \operatorname{grad}q_m \rVert \le 2\sqrt{q_m}$이다. $y(t) = \langle q_mu, u \rangle = \lVert \sqrt{q_m}u \rVert^2$라 하면 $(\ast)$와 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
|y'| &\le \lVert \mathsf{D}u \rVert\Bigl(\sum_{k=1}^{n}\lVert (\partial_kq_m)u \rVert^2\Bigr)^{1/2} \\
&\le 2\lVert \mathsf{D}u \rVert\sqrt{y}
\end{aligned}
$$
이다. $\epsilon > 0$에 대하여 $(y + \epsilon)^{1/2}$의 도함수의 크기는 $\lVert \mathsf{D}u \rVert$ 이하이므로, 적분하고 $\epsilon$을 $0$으로 보내면
$$
\begin{aligned}
&\lVert \sqrt{q_m}u(t) \rVert \\
&\quad \le \lVert \sqrt{q_m}u_0 \rVert + \Bigl|\int_0^t\lVert \mathsf{D}u \rVert\Bigr|
\end{aligned}
$$
이다. $\sqrt{q_m} \le \lVert x \rVert$이므로 오른쪽은 (1)의 오른쪽 이하이다. 이것을 $M$이라 하자. 반지름 $l$인 열린 공에서는 $\lVert x \rVert \le (1 + l^2/m)^{1/2}\sqrt{q_m}$이므로 그 공으로 제한한 $\lVert x \rVert u(t)$의 노름은 $(1 + l^2/m)^{1/2}M$ 이하이고, $m$을 키우면 $M$ 이하이다. 함수를 곱하기 항목의 (1)의 (ii)에 의해 $\lVert x \rVert u(t)$가 $\mathbf{L}^2$에 있고 그 노름은 $M$ 이하이다.

**(2)의 첫 식.** (1)과 곱하기 항목의 (2)의 (iii)에 의해 $x_ju(t)$가 $\mathbf{L}^2$에 있다. $g_m(x) = x_j(1 + \lVert x \rVert^2/m)^{-1/2}$라 하자. $|g_m| \le |x_j|$이고, $\partial_kg_m$은 $m$에 상관없이 절댓값이 $2$ 이하이며 콤팩트 집합마다 $k = j$이면 $1$로, $k \ne j$이면 $0$으로 고르게 수렴한다. $(\ast)$를 적분하면
$$
\begin{aligned}
&\langle g_mu(t), u(t) \rangle - \langle g_mu_0, u_0 \rangle \\
&\quad = \int_0^t\sum_{k=1}^{n}\operatorname{Re}\langle P_ku, (\partial_kg_m)u \rangle\,ds
\end{aligned}
$$
이다. 곱하기 항목의 (5)에 의해 왼쪽은 $\overline{x}_j(t) - \overline{x}_j(0)$으로 간다. 노름이 $2$ 이하인 작용소 $\mathsf{M}_{\partial_kg_m}$이 점마다 수렴하고, $u$가 $0$과 $t$ 사이에서 고르게 연속이므로 $(\partial_kg_m)u(s)$는 그 구간에서 $s$에 대하여 고르게 수렴한다. 따라서 오른쪽은 $\int_0^t\operatorname{Re}\langle P_ju, u \rangle\,ds$로 간다. [[uncertainty-principle-in-l2|불확정성 부등식]]의 (2)에 의해 $\operatorname{Re}\langle u, \mathsf{D}_ju \rangle = 0$이므로 $\langle P_ju, u \rangle$는 실수이고, $s$에 대하여 연속이다. 적분을 미분하면 첫 식이다.

**(2)의 둘째 식.** $P_j$는 $\mathbf{H}^1$에서 대칭이므로
$$
\begin{aligned}
&\langle P_ju(t + h), u(t + h) \rangle \\
&\qquad - \langle P_ju(t), u(t) \rangle \\
&\quad = \langle u(t + h) - u(t), P_ju(t + h) \rangle \\
&\qquad + \langle P_ju(t), u(t + h) - u(t) \rangle
\end{aligned}
$$
이다. $h$로 나누어 $h$를 $0$으로 보내면 $\overline{p}_j' = 2\operatorname{Re}\langle u', P_ju \rangle = 2\operatorname{Im}\langle Au, P_ju \rangle$이다. [[fourier-transform-on-l2-of-rn|𝐋² 의 푸리에 변환]]의 (3)에 의해 $A_0u$와 $P_ju$의 푸리에 변환은 $2\pi^2\lVert \xi \rVert^2\mathbf{F}u$와 $2\pi\xi_j\mathbf{F}u$이다. 이 둘은 $\mathbf{F}u$에 실수값 함수를 곱한 것이므로 곱하기 항목의 (3)의 (iii)과 (2)의 (v)에 의해 $\langle A_0u, P_ju \rangle = \langle P_ju, A_0u \rangle$이고, 이 값은 실수이다. 그러므로
$$
\begin{aligned}
\overline{p}_j' &= 2\operatorname{Im}\langle Vu, -i\mathsf{D}_ju \rangle \\
&= 2\operatorname{Re}\langle Vu, \mathsf{D}_ju \rangle
\end{aligned}
$$
이다. 곱의 미분법과 부분적분에 의해
$$
\begin{aligned}
&-\langle Vu, \mathsf{D}_ju \rangle = \langle \mathsf{D}_j(Vu), u \rangle \\
&\quad = \langle (\partial_jV)u, u \rangle \\
&\qquad + \langle \mathsf{D}_ju, Vu \rangle
\end{aligned}
$$
이므로 $2\operatorname{Re}\langle Vu, \mathsf{D}_ju \rangle = -\langle (\partial_jV)u, u \rangle$이다. $\partial_jV$가 유계이므로 오른쪽은 $t$에 대하여 연속이다.

**(3).** $\partial_jW(x) = c_0 + \sum_kc_kx_k$의 꼴이므로 $\langle (\partial_jW)z, z \rangle = c_0 + \sum_kc_k\overline{x}_k$이다.

**(4).** 먼저 $\lVert x \rVert u(t)$가 $\mathbf{L}^2$에 있으므로 $\varsigma(t)$는 정해진다. (i) $e \in \mathbb{R}^n$이 단위벡터이고 $g_e(x) = \langle \operatorname{grad}V(x) - \operatorname{grad}V(\overline{x}), e \rangle$라 하면 $|g_e| \le L\lVert x - \overline{x} \rVert$이다. $\lVert u \rVert = 1$이므로 (2)에 의해
$$
\begin{aligned}
&|\langle \overline{p}' + \operatorname{grad}V(\overline{x}), e \rangle| \\
&\quad = |\langle g_eu, u \rangle| \le \lVert g_eu \rVert \le L\varsigma
\end{aligned}
$$
이다. 왼쪽 벡터가 $0$이 아니면 $e$를 그 방향으로 잡는다. (ii) [[taylor-theorem|테일러 정리]]에 의해
$$
\begin{aligned}
&V'(x) = V'(\overline{x}) + V''(\overline{x})(x - \overline{x}) \\
&\quad + h(x), \\
&|h(x)| \le \tfrac{K}{2}(x - \overline{x})^2
\end{aligned}
$$
이다. $h$는 연속이고 $|h|^{1/2} \le (K/2)^{1/2}|x - \overline{x}|$이며, $\langle (x - \overline{x})u, u \rangle = 0$이다. $h$는 유계인 함수와 일차식의 합이므로 $hu$가 $\mathbf{L}^2$에 있고
$$
\begin{aligned}
|\langle hu, u \rangle| &\le \lVert |h|^{1/2}u \rVert^2 \\
&\le \tfrac{K}{2}\varsigma^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[물결 모양의 퍼텐셜]
$n = 1$이고 $V(x) = -\cos x$라 합시다. $V' = \sin x$이고 $|V'''| \le 1$입니다. 어떤 시각에 $|u|^2$이 평균 $X$, 분산 $\varsigma^2$인 가우스 밀도이면
$$
\begin{aligned}
&\int_{\mathbb{R}}\sin x\,|u(x)|^2\,dx \\
&\quad = e^{-\varsigma^2/2}\sin X
\end{aligned}
$$
입니다. $X = 1$이고 $\varsigma = 0.5$이면 힘의 평균의 크기는 $0.743$이고 평균 위치의 힘의 크기는 $\sin 1 = 0.841$입니다. 차이 $0.099$는 (4)의 (ii)의 한계 $0.125$보다 작습니다. 퍼진 입자는 퍼텐셜의 골짜기를 실제보다 얕게 느낍니다.
:::

:::example[고른 힘]
$V(x) = -\langle F, x \rangle$는 유계가 아니므로 (2)를 그대로 쓸 수 없지만, (3)에 의해 힘의 평균은 언제나 $F$입니다. [[particle-in-a-uniform-field|고른 힘을 받는 입자]]의 (2)는 해의 공식으로 $\overline{x}_j + \overline{p}_jt + \frac{1}{2}F_jt^2$을 얻었고, 이것은 고전역학의 등가속도 운동과 꼭 같습니다. 이때 파동묶음이 아무리 퍼져도 평균은 고전적인 길을 갑니다.
:::

:::counterexample[둘로 나뉜 상태]
$V(x) = -\cos x$에서 $|u|^2$이 $0$ 가까이의 좁은 봉우리와 $\pi$ 가까이의 같은 높이와 모양의 좁은 봉우리로 이루어졌고, 봉우리마다 그 중심에 대하여 대칭이라고 합시다. 평균 위치는 $\frac{\pi}{2}$이고 그곳의 힘은 $-\sin\frac{\pi}{2} = -1$입니다. 그러나 두 봉우리의 중심에서 $\sin x = 0$이고 봉우리가 대칭이므로 힘의 평균은 $0$입니다. 봉우리마다는 아주 좁아도 전체의 폭 $\varsigma$가 $\frac{\pi}{2}$ 이상이어서 (4)의 두 한계는 모두 $1$보다 크고, 이 차이를 막지 못합니다.
:::

## 확인 질문

:::check[$V = 0$이면 (2)에서 $\overline{x}_j(t)$는 무엇인가?]
$\overline{p}_j' = 0$이므로 $\overline{x}_j(t) = \overline{x}_j(0) + t\,\overline{p}_j(0)$입니다. 자유 입자의 퍼짐을 계산할 때 얻은 식과 같습니다.
:::

:::check[$u_0$이 $A$의 단위 고유벡터이고 $\lVert x \rVert u_0$이 $\mathbf{L}^2$에 있으면 힘의 평균은 얼마인가?]
$0$입니다. $u(t)$는 $u_0$에 위상만 곱한 것이므로 $\overline{p}_j(t)$가 상수이고, (2)의 둘째 식의 왼쪽이 $0$이기 때문입니다. $\overline{x}_j$도 상수이므로 운동량의 평균도 $0$입니다.
:::
