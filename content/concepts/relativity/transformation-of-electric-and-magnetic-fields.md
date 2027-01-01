---
title: 전기장과 자기장의 변환
title_en: Transformation of Electric and Magnetic Fields
aliases: [장의 변환식, 움직이는 관찰자가 재는 전기장과 자기장, field transformation, Lorentz transformation of the electromagnetic field]
kind: theorem
field: relativity
msc: ["78A25", "83A05"]
level: undergrad
proof: full
summary: 일정한 속도로 움직이는 이가 재는 전기장과 자기장을 처음의 전기장과 자기장으로 적는다. 속도와 나란한 성분은 그대로이고 수직인 성분에서는 두 장이 섞인다. 그래서 자기장이 없던 곳에서도 움직이는 이는 자기장을 잴 수 있다.
requires: [electromagnetic-field, maxwell-equations, lorentz-invariance-of-maxwell-equations, lorentz-group, lorentz-boost, boost-rotation-decomposition, rotation-group, cross-product, standard-inner-product, pullback-of-a-form, pullback-of-an-alternating-form, open-set-in-metric-space]
sources:
  - ref: zakamska-special-relativity
    loc: "9.1절, p.89; 9.3절, 식 (9.19), p.93; 식 (9.20)–(9.24), p.94; Problem 9.1 과 Problem 9.2, p.95"
    checked: original
    note: "이 항목의 (2)가 출처의 (9.23)–(9.24)와 부호까지 같은 식이다. 출처는 첫째 축 방향의 부스트만 행렬의 곱으로 계산한다. 임의의 방향의 식 (1)은 이 항목에서 계산했다. Problem 9.1 은 한 축 방향의 자기장만 있는 장을 다른 축 방향으로 움직이며 보는 문제이고, 이 항목의 확인 질문 하나가 같은 종류의 계산이다. 9.1절은 한쪽 장만 있던 곳에 다른 쪽 장이 나타난다는 것을 사고실험으로 설명하고, Problem 9.2 는 (4)의 첫 식을 느린 속도에서 어림한다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/Kinematics/Boosts.lean:71, 106, 142, 170"
    checked: original
    note: "첫째 축 방향의 부스트에서 전기장의 나란한 성분(71행)과 나머지 성분(106행), 자기장의 행렬의 성분(142행, 170행)의 식이다. 출처는 자기장을 반대칭행렬로 적으며 그 (1, 2) 성분은 이 항목의 B₃ 과 부호가 반대이다. 이것을 맞추면 이 항목의 (2)와 같은 식이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이거나 가정이 모자란 설명 문장을 고치고 부호와 변환식을 기호 계산으로 맞추었다. 지휘자가 외미분, 별 연산, 부스트의 식과 예의 수를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]], $F$는 $U$ 위의 전자기장이며 $E$와 $B$는 $F$의 전기장과 자기장이다([[electromagnetic-field|전자기장]]). [[cross-product|외적]]과 [[standard-inner-product|표준내적]]은 $\mathbb{R}^3$의 것이다. $\Lambda \in \operatorname{O}(1, 3)$([[lorentz-group|로런츠 군]])이고 $f(x) = \Lambda x$일 때 [[pullback-of-a-form|당김]] $f^*F$의 전기장과 자기장을 $E'$, $B'$으로 쓴다. 둘은 $f^{-1}(U)$ 위의 사상이다. 아래에서는 $x \in f^{-1}(U)$를 하나 잡고, $E'$과 $B'$은 $x$에서의 값, $E$와 $B$는 $f(x)$에서의 값을 뜻한다.

1. (부스트) $\mathbf{v} \in \mathbb{R}^3$, $\lVert \mathbf{v} \rVert < 1$이고 $\gamma = (1 - \lVert \mathbf{v} \rVert^2)^{-1/2}$, $u = (\gamma, \gamma\mathbf{v})$라 하자. $\Lambda$가 [[lorentz-boost|부스트]] $L_u$이면
   $$
   \begin{aligned}
   E' &= \gamma(E + \mathbf{v} \times B) \\
   &\quad - \frac{\gamma^2}{1 + \gamma}\langle \mathbf{v}, E \rangle\mathbf{v}, \\
   B' &= \gamma(B - \mathbf{v} \times E) \\
   &\quad - \frac{\gamma^2}{1 + \gamma}\langle \mathbf{v}, B \rangle\mathbf{v}
   \end{aligned}
   $$
   이다. 또 $\widehat{F}(f(x))u = L_u(0, E')$이다.
2. (첫째 축 방향) $|\beta| < 1$이고 (1)에서 $\mathbf{v} = (\beta, 0, 0)$이면 $\gamma = (1 - \beta^2)^{-1/2}$이고
   $$
   \begin{aligned}
   E'_1 &= E_1, \\
   E'_2 &= \gamma(E_2 - \beta B_3), \\
   E'_3 &= \gamma(E_3 + \beta B_2), \\
   B'_1 &= B_1, \\
   B'_2 &= \gamma(B_2 + \beta E_3), \\
   B'_3 &= \gamma(B_3 - \beta E_2)
   \end{aligned}
   $$
   이다.
3. (나란한 성분과 수직인 성분) (1)에서 $\langle \mathbf{v}, E' \rangle = \langle \mathbf{v}, E \rangle$이고 $\langle \mathbf{v}, B' \rangle = \langle \mathbf{v}, B \rangle$이다. $\mathbf{y} \in \mathbb{R}^3$이고 $\langle \mathbf{v}, \mathbf{y} \rangle = 0$이면
   $$
   \begin{aligned}
   \langle \mathbf{y}, E' \rangle &= \gamma\langle \mathbf{y}, E + \mathbf{v} \times B \rangle, \\
   \langle \mathbf{y}, B' \rangle &= \gamma\langle \mathbf{y}, B - \mathbf{v} \times E \rangle
   \end{aligned}
   $$
   이다.
4. (한쪽 장이 없을 때) (1)에서 $B = 0$이면
   $$
   B' = -\gamma\,\mathbf{v} \times E = -\mathbf{v} \times E'
   $$
   이고, $E = 0$이면
   $$
   E' = \gamma\,\mathbf{v} \times B = \mathbf{v} \times B'
   $$
   이다.
5. (공간의 직교변환) $R \in \operatorname{O}(3)$([[rotation-group|직교군]])이고 $\Lambda = \operatorname{diag}(1, R)$이면
   $$
   \begin{aligned}
   E' &= R^{-1}E, \\
   B' &= (\det R)\,R^{-1}B
   \end{aligned}
   $$
   이다. 따라서 $R$이 회전이면 두 장이 모두 벡터로 돌고, $\det R = -1$이면 $B$에는 부호가 하나 더 붙는다.
:::

:::english
The dimension of space is $3$, $U$ is an open subset of $\mathbb{R}^{1+3}$, $F$ is an electromagnetic field on $U$, and $E$ and $B$ are its electric and magnetic fields. The cross product and the standard inner product are those of $\mathbb{R}^3$. For $\Lambda \in \operatorname{O}(1, 3)$ and $f(x) = \Lambda x$, the electric and magnetic fields of the pullback $f^*F$ are written $E'$ and $B'$. They are maps on $f^{-1}(U)$. Below we fix $x \in f^{-1}(U)$, and $E'$ and $B'$ stand for the values at $x$, while $E$ and $B$ stand for the values at $f(x)$.

1. (Boosts) Let $\mathbf{v} \in \mathbb{R}^3$, $\lVert \mathbf{v} \rVert < 1$, $\gamma = (1 - \lVert \mathbf{v} \rVert^2)^{-1/2}$ and $u = (\gamma, \gamma\mathbf{v})$. If $\Lambda$ is the boost $L_u$, then
   $$
   \begin{aligned}
   E' &= \gamma(E + \mathbf{v} \times B) \\
   &\quad - \frac{\gamma^2}{1 + \gamma}\langle \mathbf{v}, E \rangle\mathbf{v}, \\
   B' &= \gamma(B - \mathbf{v} \times E) \\
   &\quad - \frac{\gamma^2}{1 + \gamma}\langle \mathbf{v}, B \rangle\mathbf{v} .
   \end{aligned}
   $$
   Moreover $\widehat{F}(f(x))u = L_u(0, E')$.
2. (Along the first axis) If $|\beta| < 1$ and $\mathbf{v} = (\beta, 0, 0)$ in (1), then $\gamma = (1 - \beta^2)^{-1/2}$ and
   $$
   \begin{aligned}
   E'_1 &= E_1, \\
   E'_2 &= \gamma(E_2 - \beta B_3), \\
   E'_3 &= \gamma(E_3 + \beta B_2), \\
   B'_1 &= B_1, \\
   B'_2 &= \gamma(B_2 + \beta E_3), \\
   B'_3 &= \gamma(B_3 - \beta E_2).
   \end{aligned}
   $$
3. (Parallel and perpendicular components) In (1), $\langle \mathbf{v}, E' \rangle = \langle \mathbf{v}, E \rangle$ and $\langle \mathbf{v}, B' \rangle = \langle \mathbf{v}, B \rangle$. If $\mathbf{y} \in \mathbb{R}^3$ and $\langle \mathbf{v}, \mathbf{y} \rangle = 0$, then
   $$
   \begin{aligned}
   \langle \mathbf{y}, E' \rangle &= \gamma\langle \mathbf{y}, E + \mathbf{v} \times B \rangle, \\
   \langle \mathbf{y}, B' \rangle &= \gamma\langle \mathbf{y}, B - \mathbf{v} \times E \rangle .
   \end{aligned}
   $$
4. (When one of the fields vanishes) In (1), if $B = 0$, then
   $$
   B' = -\gamma\,\mathbf{v} \times E = -\mathbf{v} \times E',
   $$
   and if $E = 0$, then
   $$
   E' = \gamma\,\mathbf{v} \times B = \mathbf{v} \times B' .
   $$
5. (Orthogonal transformations of space) If $R \in \operatorname{O}(3)$ and $\Lambda = \operatorname{diag}(1, R)$, then
   $$
   \begin{aligned}
   E' &= R^{-1}E, \\
   B' &= (\det R)\,R^{-1}B .
   \end{aligned}
   $$
   Hence, if $R$ is a rotation, both fields rotate as vectors, and if $\det R = -1$, then $B$ acquires an additional sign.
:::

## 직관

속도 $\mathbf{v}$로 움직이는 이는 $L_ue_0 = u$를 자기의 시간 축으로, $L_ue_1, L_ue_2, L_ue_3$을 자기의 공간 축으로 씁니다. 이 축으로 적은 좌표가 $x$이고 처음 좌표로 적은 같은 점이 $f(x) = L_ux$입니다. 그러므로 당긴 장 $f^*F$의 전기장과 자기장이 바로 움직이는 이가 재는 값입니다.

(1)의 식은 복잡해 보이지만 (3)처럼 나누면 단순합니다. 움직이는 방향의 성분은 그대로이고, 그에 수직인 성분은 $E + \mathbf{v} \times B$와 $B - \mathbf{v} \times E$의 것을 $\gamma$배 한 것입니다.

속도가 작으면 $\gamma$가 거의 $1$이고 (1)의 마지막 항은 $\lVert \mathbf{v} \rVert^2$에 비례해 작으므로, $E'$은 $E + \mathbf{v} \times B$와, $B'$은 $B - \mathbf{v} \times E$와 거의 같습니다. 자석에 대해 움직이는 도선에 전류가 생기는 까닭을, 가만히 있는 이는 전하가 자기장 속에서 움직여 힘을 받기 때문이라 하고 도선과 함께 움직이는 이는 전기장이 있기 때문이라 합니다. (4)의 둘째 식이 이 두 말을 이어 줍니다.

시간 방향을 지키는 로런츠 변환은 모두 $L_u\operatorname{diag}(1, R)$ 꼴이므로([[boost-rotation-decomposition|부스트와 회전으로 분해하기]]) (1)과 (5)를 차례로 쓰면 장의 변환을 모두 얻습니다. 시간 방향을 뒤집는 것은 여기에 [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]의 (5)에 나온 시간 뒤집기를 더하면 됩니다.

## 증명

:::idea
전기장은 행렬 $L_u^{-1}\widehat{F}L_u$의 첫 열에서 읽는다. 자기장은 따로 계산하지 않고, 별 연산이 행렬식이 $1$인 변환과 순서를 바꿀 수 있다는 것에서 얻는다.
:::

:::hint
$E'$은 $L_u^{-1}\widehat{F}L_ue_0 = L_u^{-1}\widehat{F}u$의 공간 성분입니다. $L_u^{-1}$은 속도를 $-\mathbf{v}$로 바꾼 부스트입니다.
:::

:::hint
별 연산은 전기장과 자기장의 쌍 $(E, B)$를 $(-B, E)$로 바꿉니다. 전기장의 식을 $\star F$에 써 봅니다.
:::

:::proof
"불변성의 ($k$)"는 [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]의 번호이다.

**(1)의 증명.** 불변성의 (1)에 의해 $f^*F$의 $x$에서의 행렬은 $L_u^{-1}\widehat{F}(f(x))L_u$이고 그 첫 열은 $(0, E')$이다. $L_ue_0 = u$이므로
$$
(0, E') = L_u^{-1}\widehat{F}(f(x))u
$$
이고, $L_u$를 곱하면 (1)의 마지막 식이다. $z = \widehat{F}(f(x))u$라 하면 [[electromagnetic-field|전자기장]]의 (4)의 (ii)에 의해
$$
z = \bigl(\gamma\langle E, \mathbf{v} \rangle,\ \gamma(E + \mathbf{v} \times B)\bigr)
$$
이다. $L_u^{-1}$은 $(\gamma, -\gamma\mathbf{v})$의 부스트이므로([[lorentz-boost|로런츠 부스트]]의 (3)) $L_u^{-1}z$의 공간 성분은
$$
\mathbf{z} - \Bigl(z_0 - \frac{\gamma\langle \mathbf{v}, \mathbf{z} \rangle}{1 + \gamma}\Bigr)\gamma\mathbf{v}
$$
이다. $\langle \mathbf{v}, \mathbf{v} \times B \rangle = 0$이므로([[cross-product|외적]]의 (3)) $\langle \mathbf{v}, \mathbf{z} \rangle = \gamma\langle \mathbf{v}, E \rangle$이고, 괄호는
$$
\Bigl(\gamma - \frac{\gamma^2}{1 + \gamma}\Bigr)\langle \mathbf{v}, E \rangle = \frac{\gamma}{1 + \gamma}\langle \mathbf{v}, E \rangle
$$
이다. 이것을 넣으면 $E'$의 식이 나온다.

$\det L_u = 1$이므로 불변성의 (3)에 의해 $\star(f^*F) = f^*(\star F)$이다. 왼쪽의 전기장은 $-B'$이고, $\star F$의 전기장과 자기장은 $-B$와 $E$이다. 방금 얻은 전기장의 식을 $\star F$에 쓰면
$$
\begin{aligned}
-B' &= \gamma(-B + \mathbf{v} \times E) \\
&\quad + \frac{\gamma^2}{1 + \gamma}\langle \mathbf{v}, B \rangle\mathbf{v}
\end{aligned}
$$
이다.

**(3)의 증명.** $\gamma^2\lVert \mathbf{v} \rVert^2 = \gamma^2 - 1$이므로
$$
\begin{aligned}
\langle \mathbf{v}, E' \rangle &= \Bigl(\gamma - \frac{\gamma^2\lVert \mathbf{v} \rVert^2}{1 + \gamma}\Bigr)\langle \mathbf{v}, E \rangle \\
&= \langle \mathbf{v}, E \rangle
\end{aligned}
$$
이다. $\langle \mathbf{v}, \mathbf{y} \rangle = 0$이면 (1)의 마지막 항은 $\mathbf{y}$와의 내적이 $0$이다. $B'$도 같다.

**(2)의 증명.** $\mathbf{v} \times B = (0, -\beta B_3, \beta B_2)$이고 $\mathbf{v} \times E = (0, -\beta E_3, \beta E_2)$이다. 둘째와 셋째 성분은 (3)에서 $\mathbf{y}$로 $\mathbf{e}_2$와 $\mathbf{e}_3$을 잡은 것이다. 첫째 성분은 $\beta \ne 0$이면 (3)의 첫 문장에서 나오고, $\beta = 0$이면 (1)에서 $E' = E$, $B' = B$이다.

**(4)의 증명.** $B = 0$이면 (1)에서 $B' = -\gamma\,\mathbf{v} \times E$이다. $\mathbf{v} \times \mathbf{v} = 0$이므로 $\mathbf{v} \times E' = \gamma\,\mathbf{v} \times E$이다. $E = 0$인 경우도 같다.

**(5)의 증명.** $T$를 행렬이 $\operatorname{diag}(1, R)$인 선형사상, $\varphi = F(f(x))$라 하자. [[electromagnetic-field|전자기장]]의 (1)에 의해
$$
\begin{aligned}
(T^*\varphi)(w, z) &= \langle E, R\mathbf{w} \rangle z_0 \\
&\quad - w_0\langle E, R\mathbf{z} \rangle \\
&\quad + \langle B, R\mathbf{w} \times R\mathbf{z} \rangle
\end{aligned}
$$
이다. $\langle E, R\mathbf{w} \rangle = \langle R^{-1}E, \mathbf{w} \rangle$이고, [[cross-product|외적]]의 (6)에 의해 $\langle B, R\mathbf{w} \times R\mathbf{z} \rangle = (\det R)\langle R^{-1}B, \mathbf{w} \times \mathbf{z} \rangle$이다. 분해가 하나뿐이므로 $E'$과 $B'$은 적은 대로이다.
:::

## 예시와 반례

:::example[전기장만 있던 곳에 나타나는 자기장]
$E = (0, 1, 0)$, $B = 0$인 상수의 장을 $\mathbf{v} = (\frac{3}{5}, 0, 0)$으로 움직이며 본다고 합시다. $\gamma = \frac{5}{4}$이므로 (2)에 의해 $E' = (0, \frac{5}{4}, 0)$이고 $B' = (0, 0, -\frac{3}{4})$입니다. $-\mathbf{v} \times E' = (0, 0, -\frac{3}{5} \cdot \frac{5}{4})$이므로 (4)와 맞습니다. 전기장도 커지고 없던 자기장도 생겼지만 $\lVert E' \rVert^2 - \lVert B' \rVert^2 = \frac{25}{16} - \frac{9}{16} = 1$은 처음의 값과 같습니다.
:::

:::counterexample[자기장만 있는 장은 움직여도 전기장만 있는 장이 되지 않는다]
어떤 점에서 $E = 0$이고 $B \ne 0$이면, 어떤 속도로 움직여도 그 점에서 $B' = 0$이 되지 않습니다. $B' = 0$이라면 (4)에 의해 $E' = \mathbf{v} \times B' = 0$이어서 당긴 장이 그 점에서 $0$입니다. 그러면 $L_u^{-1}\widehat{F}L_u$가 영행렬이므로 $\widehat{F}$도 영행렬이고, $B \ne 0$과 어긋납니다. 전기장과 자기장은 섞이지만 아무렇게나 바뀌지는 않습니다.
:::

:::counterexample[거울에 비춘 자기장은 벡터처럼 바뀌지 않는다]
$R = \operatorname{diag}(1, 1, -1)$은 셋째 축을 뒤집는 거울입니다. $B = (0, 0, 1)$이면 (5)에 의해 $B' = -R^{-1}B = (0, 0, 1)$입니다. 같은 방향의 전기장 $E = (0, 0, 1)$은 $E' = (0, 0, -1)$이 됩니다. 셋째 축에 수직인 평면에서 도는 전류는 이 거울에 비추어도 도는 방향이 그대로라는 것과 맞습니다.
:::

## 확인 질문

:::check[속도와 나란한 전기장만 있으면 움직이는 이는 무엇을 재는가?]
$B = 0$이고 $E = c\mathbf{v}$($c$는 실수)이면 $\mathbf{v} \times E = 0$이므로 $B' = 0$입니다. $E'$에는 (1)에 의해 $\mathbf{v}$의 실수배만 나오고 (3)에 의해 $\langle \mathbf{v}, E' \rangle = \langle \mathbf{v}, E \rangle$이므로 $E' = E$입니다. $\mathbf{v} = 0$이면 $E = 0$이고 이때도 맞습니다.
:::

:::check[전기장이 없는 곳을 가로질러 움직이면 전기장이 얼마나 생기는가?]
$E = 0$, $B = (0, 2, 0)$이고 $\mathbf{v} = (\frac{3}{5}, 0, 0)$이면 (2)에 의해 $E'_3 = \frac{5}{4} \cdot \frac{3}{5} \cdot 2 = \frac{3}{2}$이고 나머지 성분은 $0$입니다. $B' = (0, \frac{5}{2}, 0)$이고 $\mathbf{v} \times B' = (0, 0, \frac{3}{2})$이 $E'$과 같습니다.
:::
