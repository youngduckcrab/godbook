---
title: 전자기장은 2-형식이다
title_en: The Electromagnetic Field as a 2-Form
aliases: [전자기장, 전기장, 자기장, 전자기장 텐서, electromagnetic field, electric field, magnetic field, field strength tensor, Faraday 2-form]
kind: definition
field: relativity
msc: ["78A25", "83A05", "15A75"]
level: undergrad
summary: 전기장과 자기장은 따로 있는 두 벡터장이 아니라 시공간 위의 2-형식 하나를 시간 쪽과 공간 쪽으로 나누어 읽은 것이다. 이 2-형식을 민코프스키 형식으로 행렬로 바꾸면 길이가 1 인 시간꼴 벡터마다 그 방향으로 움직이는 이가 재는 전기장이 나온다.
requires: [minkowski-form, causal-vectors, subspaces-of-minkowski-space, pseudo-orthonormal-basis, lorentz-group, lorentz-boost, differential-form, pullback-of-a-form, pullback-of-an-alternating-form, forms-on-r3-and-cross-product, basis-of-alternating-forms, wedge-product-properties, alternating-form, rotation-about-an-axis, cross-product, trace, transpose, open-set-in-metric-space]
sources:
  - ref: zakamska-special-relativity
    loc: "9.1절, (b), p.89; 9.2절, 식 (9.5), p.90; 식 (9.6)–(9.9), p.91; 식 (9.10)–(9.11), p.92"
    checked: original
    note: "출처는 로런츠 힘의 식에서 시작해 4-속도에 곱하는 행렬 (9.10)을 얻는다. 그 행렬이 이 항목의 F̂ 이다. 이 항목은 2-형식에서 시작해 행렬을 얻고, 힘의 법칙은 쓰지 않는다. 확인 질문 '어떤 이에게 전기장이 영벡터이면 다른 이에게도 그런가?'는 9.1절의 둘째 사고실험과 같은 발상이다."
  - ref: hehl-maxwell-minkowski
    loc: "1절, 식 (5), p.2"
    checked: original
    note: "출처의 (5)의 둘째 식이 이 항목의 분해와 같은 꼴(E∧dt + B)이다. 출처의 E 와 B 는 공간의 형식이고, 이 항목은 그것을 벡터 E 의 일 형식과 벡터 B 의 유량 형식으로 적는다."
  - ref: jacobson-aristotelian-electrodynamics
    loc: "II절, 식 (2)–(3), p.1"
    checked: original
    note: "출처는 한 축 방향의 고른 장을 이 항목과 같은 순서의 쐐기곱(전기장 쪽은 공간 다음에 dt)으로 적는다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/Kinematics/FieldStrength.lean:73, 333, 344"
    checked: original
    note: "출처는 장을 퍼텐셜의 미분으로 정의하고(73행) 반대칭임을 보인다(333행, 344행). 이 항목은 퍼텐셜 없이 2-형식을 바로 잡는다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이거나 가정이 모자란 설명 문장을 고치고 부호와 변환식을 기호 계산으로 맞추었다. 지휘자가 외미분, 별 연산, 부스트의 식과 예의 수를 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $n = 3$이다. $\mathbb{R}^{1+3}$의 좌표 $x = (x_0, \mathbf{x})$, 민코프스키 형식 $\eta$와 $q$, 행렬 $J = \operatorname{diag}(-1, 1, 1, 1)$, 표준기저 $e_0, \dots, e_3$과 $\mathbb{R}^3$의 표준기저 $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$은 [[minkowski-form|민코프스키 공간]]의 것이다. $x_0$을 $t$로도 쓴다. 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 나누어 적은 행렬은 [[lorentz-group|로런츠 군]], [[cross-product|외적]]의 행렬 $K_b$(곧 $K_b\mathbf{y} = b \times \mathbf{y}$)는 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 것이다. $k$-교대형식의 공간 $\operatorname{Alt}^k$는 [[alternating-form|교대형식]], 형식과 $r$번 연속미분가능한 형식은 [[differential-form|미분형식]], 일 형식과 유량 형식은 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 것이다. $U$는 $\mathbb{R}^{1+3}$의 [[open-set-in-metric-space|열린집합]]이다.

**시공간의 형식.** $u = (u_0, \mathbf{u})$에서의 값이 $u_0$인 $1$-교대형식을 $dt$로, $u_k$인 것을 $dx_k$($k = 1, 2, 3$)로 쓴다. 곧 미분형식의 항목들에서 $\mathbb{R}^4$의 $dx_1, dx_2, dx_3, dx_4$로 쓰는 것이 여기서는 차례로 $dt, dx_1, dx_2, dx_3$이다.
$$
\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3
$$
으로 둔다. $\pi(u_0, \mathbf{u}) = \mathbf{u}$인 선형사상 $\pi : \mathbb{R}^{1+3} \to \mathbb{R}^3$과 $a \in \mathbb{R}^3$에 대하여, $\mathbb{R}^3$의 일 형식과 유량 형식을 $\pi$로 [[pullback-of-an-alternating-form|당긴 것]]을 같은 기호 ${\operatorname{wk}_a}$, ${\operatorname{fl}_a}$로 쓴다. 곧
$$
\begin{aligned}
{\operatorname{wk}_a}(u) &= \langle a, \mathbf{u} \rangle, \\
{\operatorname{fl}_a}(u, w) &= \langle a, \mathbf{u} \times \mathbf{w} \rangle
\end{aligned}
$$
이고
$$
\begin{aligned}
{\operatorname{wk}_a} &= a_1\,dx_1 + a_2\,dx_2 + a_3\,dx_3, \\
{\operatorname{fl}_a} &= a_1\,dx_2 \wedge dx_3 \\
&\quad + a_2\,dx_3 \wedge dx_1 \\
&\quad + a_3\,dx_1 \wedge dx_2
\end{aligned}
$$
이다. 사상 $V : U \to \mathbb{R}^3$에 대하여 $x$에서의 값이 ${\operatorname{wk}_{V(x)}}$, ${\operatorname{fl}_{V(x)}}$인 $U$ 위의 형식을 ${\operatorname{wk}_V}$, ${\operatorname{fl}_V}$로 쓴다.

**전자기장.** $U$ 위의 $2$-형식 $F$를 $U$ 위의 **전자기장**(electromagnetic field)이라 한다. 아래 (1)에 의해
$$
F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}
$$
인 $E, B : U \to \mathbb{R}^3$이 꼭 하나씩 있다. $E$를 $F$의 **전기장**(electric field), $B$를 $F$의 **자기장**(magnetic field)이라 한다. 점마다 행렬
$$
\widehat{F}(x) = \begin{pmatrix} 0 & E(x)^T \\ E(x) & -K_{B(x)} \end{pmatrix}
$$
를 $F$의 **행렬**이라 한다. 상수 형식, 곧 $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$의 행렬 $\widehat{\varphi}$도 같은 식으로 정한다.

다음이 성립한다. $F$는 전기장이 $E$, 자기장이 $B$인 $U$ 위의 전자기장이고 $x \in U$이다.

1. (분해) $U$ 위의 모든 $2$-형식은 사상 $E, B : U \to \mathbb{R}^3$으로 ${\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}$로 쓰이고, $E$와 $B$는 하나뿐이다. 값은
   $$
   \begin{aligned}
   F(x)(u, w) &= \langle E(x), \mathbf{u} \rangle w_0 \\
   &\quad - u_0 \langle E(x), \mathbf{w} \rangle \\
   &\quad + \langle B(x), \mathbf{u} \times \mathbf{w} \rangle
   \end{aligned}
   $$
   이다. $r$이 $0$ 이상인 정수일 때 $F$가 $r$번 연속미분가능한 것은 정확히 $E$와 $B$가 모두 $r$번 연속미분가능할 때이다.
2. (행렬) 모든 $u, w \in \mathbb{R}^{1+3}$에서
   $$
   \eta(\widehat{F}(x)u, w) = F(x)(w, u)
   $$
   이고, 이 성질을 갖는 $4 \times 4$ 실행렬은 $\widehat{F}(x)$뿐이다. 성분으로는
   $$
   \begin{aligned}
   \widehat{F}(x)u = \bigl(&\langle E(x), \mathbf{u} \rangle, \\
   &u_0 E(x) + \mathbf{u} \times B(x)\bigr)
   \end{aligned}
   $$
   이다.
3. (어떤 행렬이 나오는가) $4 \times 4$ 실행렬 $A$에 대하여 다음 넷은 서로 같은 말이다.
   - (가) $(JA)^T = -JA$이다.
   - (나) 모든 $u, w$에서 $\eta(Au, w) = -\eta(u, Aw)$이다.
   - (다) 모든 $u$에서 $\eta(Au, u) = 0$이다.
   - (라) $A = \widehat{\varphi}$인 $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$이 있다.

   이때 $\varphi$는 하나뿐이고 $\operatorname{tr} A = 0$이다.
4. (시간꼴 벡터가 재는 전기장) $u$가 $q(u) = -1$인 미래 벡터일 때 $\widehat{F}(x)u$를 $x$에서 **$u$에 대한 전기장**이라 한다.
   - (i) $\eta(\widehat{F}(x)u, u) = 0$이다. $u = e_0$이면 $\widehat{F}(x)e_0 = (0, E(x))$이다.
   - (ii) $u = (\gamma, \gamma\mathbf{v})$이면([[lorentz-boost|로런츠 부스트]]의 (8))
     $$
     \begin{aligned}
     &\widehat{F}(x)u \\
     &\ = \gamma\bigl(\langle E(x), \mathbf{v} \rangle, \\
     &\qquad E(x) + \mathbf{v} \times B(x)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $f_0, f_1, f_2, f_3$이 $f_0 = u$인 [[pseudo-orthonormal-basis|유사정규직교 기저]]이면
     $$
     \begin{aligned}
     \widehat{F}(x)u &= F(x)(f_1, u)f_1 \\
     &\quad + F(x)(f_2, u)f_2 \\
     &\quad + F(x)(f_3, u)f_3
     \end{aligned}
     $$
     이다.
5. (쐐기곱) $a, b, a', b' \in \mathbb{R}^3$이면
   $$
   \begin{aligned}
   &({\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}) \\
   &\qquad \wedge ({\operatorname{wk}_{a'}} \wedge dt + {\operatorname{fl}_{b'}}) \\
   &\quad = -\bigl(\langle a, b' \rangle + \langle b, a' \rangle\bigr)\,\omega
   \end{aligned}
   $$
   이다. 따라서 $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$이고 모든 $\psi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$에서 $\psi \wedge \varphi = 0$이면 $\varphi = 0$이다.
:::

:::english
The dimension of space is $n = 3$. The coordinates $x = (x_0, \mathbf{x})$ of $\mathbb{R}^{1+3}$, the Minkowski form $\eta$ and $q$, the matrix $J = \operatorname{diag}(-1, 1, 1, 1)$, the standard basis $e_0, \dots, e_3$ and the standard basis $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ of $\mathbb{R}^3$ are those of Minkowski space. We also write $t$ for $x_0$. Future vectors and partitioned matrices are as in the entries on causal vectors and on the Lorentz group, and $K_b$ is the matrix of the cross product, that is, $K_b\mathbf{y} = b \times \mathbf{y}$. The space $\operatorname{Alt}^k$ of alternating $k$-forms, differential forms and $r$ times continuously differentiable forms, and the work and flux forms are those of the entries on alternating forms, on differential forms, and on contraction and forms on $\mathbb{R}^3$. $U$ is an open subset of $\mathbb{R}^{1+3}$.

**Forms on spacetime.** We write $dt$ for the alternating $1$-form whose value at $u = (u_0, \mathbf{u})$ is $u_0$, and $dx_k$ for the one whose value is $u_k$ ($k = 1, 2, 3$). In other words, what the entries on differential forms write as $dx_1, dx_2, dx_3, dx_4$ on $\mathbb{R}^4$ is written here as $dt, dx_1, dx_2, dx_3$, in this order. Put
$$
\omega = dt \wedge dx_1 \wedge dx_2 \wedge dx_3 .
$$
For the linear map $\pi : \mathbb{R}^{1+3} \to \mathbb{R}^3$, $\pi(u_0, \mathbf{u}) = \mathbf{u}$, and $a \in \mathbb{R}^3$, the pullbacks by $\pi$ of the work form and the flux form on $\mathbb{R}^3$ are denoted by the same symbols ${\operatorname{wk}_a}$ and ${\operatorname{fl}_a}$. That is,
$$
\begin{aligned}
{\operatorname{wk}_a}(u) &= \langle a, \mathbf{u} \rangle, \\
{\operatorname{fl}_a}(u, w) &= \langle a, \mathbf{u} \times \mathbf{w} \rangle
\end{aligned}
$$
and
$$
\begin{aligned}
{\operatorname{wk}_a} &= a_1\,dx_1 + a_2\,dx_2 + a_3\,dx_3, \\
{\operatorname{fl}_a} &= a_1\,dx_2 \wedge dx_3 \\
&\quad + a_2\,dx_3 \wedge dx_1 \\
&\quad + a_3\,dx_1 \wedge dx_2 .
\end{aligned}
$$
For a map $V : U \to \mathbb{R}^3$, the forms on $U$ whose values at $x$ are ${\operatorname{wk}_{V(x)}}$ and ${\operatorname{fl}_{V(x)}}$ are written ${\operatorname{wk}_V}$ and ${\operatorname{fl}_V}$.

**Electromagnetic field.** A $2$-form $F$ on $U$ is called an **electromagnetic field** on $U$. By (1) below there are unique $E, B : U \to \mathbb{R}^3$ with
$$
F = {\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B} .
$$
$E$ is called the **electric field** and $B$ the **magnetic field** of $F$. At each point the matrix
$$
\widehat{F}(x) = \begin{pmatrix} 0 & E(x)^T \\ E(x) & -K_{B(x)} \end{pmatrix}
$$
is called the **matrix** of $F$. The matrix $\widehat{\varphi}$ of a constant form, that is, of $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$, is defined by the same formula.

The following hold, where $F$ is an electromagnetic field on $U$ with electric field $E$ and magnetic field $B$, and $x \in U$.

1. (Decomposition) Every $2$-form on $U$ can be written as ${\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}$ with maps $E, B : U \to \mathbb{R}^3$, and $E$ and $B$ are unique. Its values are
   $$
   \begin{aligned}
   F(x)(u, w) &= \langle E(x), \mathbf{u} \rangle w_0 \\
   &\quad - u_0 \langle E(x), \mathbf{w} \rangle \\
   &\quad + \langle B(x), \mathbf{u} \times \mathbf{w} \rangle .
   \end{aligned}
   $$
   For an integer $r \ge 0$, $F$ is $r$ times continuously differentiable if and only if both $E$ and $B$ are.
2. (Matrix) For all $u, w \in \mathbb{R}^{1+3}$,
   $$
   \eta(\widehat{F}(x)u, w) = F(x)(w, u),
   $$
   and $\widehat{F}(x)$ is the only real $4 \times 4$ matrix with this property. In components,
   $$
   \begin{aligned}
   \widehat{F}(x)u = \bigl(&\langle E(x), \mathbf{u} \rangle, \\
   &u_0 E(x) + \mathbf{u} \times B(x)\bigr).
   \end{aligned}
   $$
3. (Which matrices occur) For a real $4 \times 4$ matrix $A$ the following four are equivalent.
   - (a) $(JA)^T = -JA$.
   - (b) $\eta(Au, w) = -\eta(u, Aw)$ for all $u, w$.
   - (c) $\eta(Au, u) = 0$ for all $u$.
   - (d) $A = \widehat{\varphi}$ for some $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$.

   In this case $\varphi$ is unique and $\operatorname{tr} A = 0$.
4. (Electric field measured by a timelike vector) For a future vector $u$ with $q(u) = -1$, $\widehat{F}(x)u$ is called the **electric field relative to $u$** at $x$.
   - (i) $\eta(\widehat{F}(x)u, u) = 0$. If $u = e_0$, then $\widehat{F}(x)e_0 = (0, E(x))$.
   - (ii) If $u = (\gamma, \gamma\mathbf{v})$ (part (8) of the entry on Lorentz boosts), then
     $$
     \begin{aligned}
     &\widehat{F}(x)u \\
     &\ = \gamma\bigl(\langle E(x), \mathbf{v} \rangle, \\
     &\qquad E(x) + \mathbf{v} \times B(x)\bigr).
     \end{aligned}
     $$
   - (iii) If $f_0, f_1, f_2, f_3$ is a pseudo-orthonormal basis with $f_0 = u$, then
     $$
     \begin{aligned}
     \widehat{F}(x)u &= F(x)(f_1, u)f_1 \\
     &\quad + F(x)(f_2, u)f_2 \\
     &\quad + F(x)(f_3, u)f_3 .
     \end{aligned}
     $$
5. (Wedge product) For $a, b, a', b' \in \mathbb{R}^3$,
   $$
   \begin{aligned}
   &({\operatorname{wk}_a} \wedge dt + {\operatorname{fl}_b}) \\
   &\qquad \wedge ({\operatorname{wk}_{a'}} \wedge dt + {\operatorname{fl}_{b'}}) \\
   &\quad = -\bigl(\langle a, b' \rangle + \langle b, a' \rangle\bigr)\,\omega .
   \end{aligned}
   $$
   Hence if $\varphi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$ and $\psi \wedge \varphi = 0$ for all $\psi \in \operatorname{Alt}^2(\mathbb{R}^{1+3})$, then $\varphi = 0$.
:::

## 직관

시공간은 $4$차원이므로 한 점에서 $2$-교대형식을 정하는 수는 여섯입니다. 벡터 둘을 골라 넣는 방법이 여섯 가지이기 때문입니다. 셋은 시간 축과 공간 축을 하나씩 고른 것이고, 나머지 셋은 공간 축만 둘 고른 것입니다. 앞의 셋이 전기장이고 뒤의 셋이 자기장입니다. 그러니 "전기장과 자기장"은 시간 축을 정한 다음에야 나뉘는 말입니다. 다른 시간 축을 잡으면 같은 $F$가 다른 $E$와 $B$로 나뉠 수 있습니다.

행렬 $\widehat{F}$는 같은 내용을 벡터에서 벡터로 가는 사상으로 적은 것입니다. 물리에서 속도가 $\mathbf{v}$이고 전하가 $1$인 입자가 받는 힘은 $E + \mathbf{v} \times B$로 적습니다. (4)의 (ii)를 보면 이 식의 $\gamma$배가 $\widehat{F}u$의 공간 성분입니다. 가만히 있는 이가 힘의 일부를 자기력이라 부를 때, 입자와 함께 움직이는 이는 자기가 재는 전기장이 입자를 민다고 말합니다.

(3)의 (다)는 $\widehat{F}u$가 언제나 $u$와 $\eta$에 대해 직교한다는 뜻입니다. 이것은 2-형식에 같은 벡터를 두 번 넣으면 $0$이라는 말을 옮긴 것입니다.

## 성질의 증명

:::proof
"끼움의 ($k$)"는 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 번호이다. 점 $x$를 하나 고정하고, 값이 $x$에서의 것일 때는 $E$, $B$처럼 $x$를 빼고 쓴다.

**시공간의 형식.** $\pi^*$는 쐐기곱과 합, 실수배를 지키고([[pullback-of-an-alternating-form|교대형식의 당김]]의 (1), (2)) $\mathbb{R}^3$의 좌표의 $1$-형식을 $dx_k$로 당긴다. 따라서 끼움의 (5)와 (7)에서 진술의 두 식이 나온다.

**(1)의 증명.** [[wedge-product-properties|쐐기곱의 성질]]의 (2)와 [[basis-of-alternating-forms|교대형식의 기저]]의 (4)에 의해, $\mathbb{R}^{1+3}$의 모든 $2$-교대형식은 여섯 형식
$$
\begin{gathered}
dx_1 \wedge dt,\quad dx_2 \wedge dt,\quad dx_3 \wedge dt, \\
dx_2 \wedge dx_3,\quad dx_3 \wedge dx_1,\quad dx_1 \wedge dx_2
\end{gathered}
$$
의 실수배의 합으로 꼭 한 가지로 쓰인다. 이것들은 기저의 형식 $dx_I$와 같거나 부호만 다르기 때문이다. 계수를 차례로 $E_1, E_2, E_3, B_1, B_2, B_3$이라 하면 그 합이 ${\operatorname{wk}_E} \wedge dt + {\operatorname{fl}_B}$이다. $F$의 계수함수는 이 여섯 함수와 부호만 다르므로 매끄러움에 관한 문장이 나온다. $dx_k \wedge dt$의 $(u, w)$에서의 값은 $u_k w_0 - w_k u_0$이므로([[basis-of-alternating-forms|교대형식의 기저]]의 $dx_I$의 정의) ${\operatorname{wk}_E} \wedge dt$의 값은 $\langle E, \mathbf{u} \rangle w_0 - \langle E, \mathbf{w} \rangle u_0$이고, 여기에 ${\operatorname{fl}_B}$의 값을 더한다.

**(2)의 증명.** 나누어 적은 행렬의 작용에 $-K_B\mathbf{u} = -B \times \mathbf{u} = \mathbf{u} \times B$를 넣으면 성분의 식이 나온다. 따라서
$$
\begin{aligned}
&\eta(\widehat{F}u, w) \\
&\quad = -\langle E, \mathbf{u} \rangle w_0 + u_0 \langle E, \mathbf{w} \rangle \\
&\qquad + \langle \mathbf{u} \times B, \mathbf{w} \rangle
\end{aligned}
$$
이다. [[cross-product|외적]]의 (2)에 의해 $\langle \mathbf{u} \times B, \mathbf{w} \rangle = \langle \mathbf{w} \times \mathbf{u}, B \rangle$이므로 오른쪽은 (1)의 식에서 $u$와 $w$를 바꾼 $F(w, u)$이다. 행렬이 하나뿐인 것은 [[minkowski-form|민코프스키 공간]]의 (4)에서 나온다.

**(3)의 증명.** $\eta(Au, w) = \langle JAu, w \rangle$이고 $\eta(u, Aw) = \langle u, JAw \rangle = \langle (JA)^Tu, w \rangle$이므로 (가)와 (나)는 같은 말이다. (나)에서 $w = u$로 두면 $\eta$가 대칭이므로 (다)이다. (다)를 $u + w$에 쓰면
$$
\begin{aligned}
0 &= \eta(A(u + w), u + w) \\
&= \eta(Au, w) + \eta(Aw, u)
\end{aligned}
$$
이고 이것이 (나)이다. (라)이면 (2)에 의해 $\eta(Au, u) = \varphi(u, u) = 0$이므로 (다)이다. 이제 (나)를 가정하자. $\varphi(w, u) = \eta(Au, w)$로 두면 $\varphi$는 두 변수에 대해 선형이고 $\varphi(u, u) = \eta(Au, u) = 0$이므로 $2$-교대형식이다. (2)의 유일성에 의해 $A = \widehat{\varphi}$이고, $\varphi$는 이 식으로 $A$에서 정해지므로 하나뿐이다. $K_b$의 대각성분이 모두 $0$이므로 $\operatorname{tr} \widehat{\varphi} = 0$이다.

**(4)의 증명.** (i)은 (3)의 (다)와 (2)에서 나온다. (ii)는 (2)에 $u_0 = \gamma$, $\mathbf{u} = \gamma\mathbf{v}$를 넣은 것이다. (iii)에서 [[pseudo-orthonormal-basis|유사정규직교 기저]]의 (1)에 의해 $\widehat{F}u$의 $f_0$의 계수는 $-\eta(\widehat{F}u, u) = 0$이고, $f_k$의 계수는 $\eta(\widehat{F}u, f_k) = F(f_k, u)$이다.

**(5)의 증명.** $dt \wedge dt = 0$이므로 $({\operatorname{wk}_a} \wedge dt) \wedge ({\operatorname{wk}_{a'}} \wedge dt) = 0$이다. ${\operatorname{fl}_b} \wedge {\operatorname{fl}_{b'}}$은 $\mathbb{R}^3$ 위의 $4$-교대형식을 당긴 것이므로 $0$이다. 끼움의 (6)을 $\pi$로 당기면 ${\operatorname{wk}_a} \wedge {\operatorname{fl}_{b'}} = \langle a, b' \rangle\,dx_1 \wedge dx_2 \wedge dx_3$이다. 그러므로
$$
\begin{aligned}
&{\operatorname{wk}_a} \wedge dt \wedge {\operatorname{fl}_{b'}} \\
&\quad = -dt \wedge {\operatorname{wk}_a} \wedge {\operatorname{fl}_{b'}} \\
&\quad = -\langle a, b' \rangle\,\omega
\end{aligned}
$$
이다. $2$-형식끼리는 순서를 바꾸어도 쐐기곱이 같으므로 ${\operatorname{fl}_b} \wedge {\operatorname{wk}_{a'}} \wedge dt = -\langle b, a' \rangle\,\omega$이고, 모두 더하면 첫 식이다. $\varphi = {\operatorname{wk}_{a'}} \wedge dt + {\operatorname{fl}_{b'}}$이 마지막 문장의 가정을 만족하면, $\psi$로 $a = b'$, $b = a'$인 것을 잡아 $\lVert b' \rVert^2 + \lVert a' \rVert^2 = 0$을 얻는다. 따라서 $a' = b' = 0$이고 $\varphi = 0$이다.
:::

## 예시와 반례

:::example[상수인 장의 행렬과 움직이는 이가 재는 전기장]
모든 점에서 $E = (1, 2, 0)$이고 $B = (0, 0, 3)$이라 합시다. 그러면
$$
\begin{aligned}
F &= dx_1 \wedge dt + 2\,dx_2 \wedge dt \\
&\quad + 3\,dx_1 \wedge dx_2
\end{aligned}
$$
이고
$$
\widehat{F} = \begin{pmatrix} 0 & 1 & 2 & 0 \\ 1 & 0 & 3 & 0 \\ 2 & -3 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}
$$
입니다. $\mathbf{v} = (\frac{3}{5}, 0, 0)$이면 $u = (\frac{5}{4}, \frac{3}{4}, 0, 0)$이고 $\widehat{F}u = (\frac{3}{4}, \frac{5}{4}, \frac{1}{4}, 0)$입니다. $\eta(\widehat{F}u, u) = -\frac{3}{4} \cdot \frac{5}{4} + \frac{5}{4} \cdot \frac{3}{4} = 0$이므로 (4)의 (i)과 맞습니다. 가만히 있는 이에게는 둘째 축 방향의 전기장이 $2$인데, $u$에 대한 전기장의 둘째 공간 성분은 $\frac{1}{4}$입니다.
:::

:::counterexample[전자기장의 행렬은 반대칭행렬이 아닐 수 있다]
$F = dx_1 \wedge dt$이면 $E = (1, 0, 0)$, $B = 0$이고 $\widehat{F}$의 $(0, 1)$ 성분과 $(1, 0)$ 성분이 모두 $1$입니다. $\widehat{F}$는 영행렬이 아닌 대칭행렬이므로 반대칭행렬이 아닙니다. (3)에서 반대칭인 것은 $\widehat{F}$가 아니라 $J\widehat{F}$입니다. $\widehat{F}$ 자신이 반대칭인 것은 정확히 $E = 0$일 때입니다.
:::

:::counterexample[곱의 순서를 바꾸면 전기장의 부호가 바뀐다]
$dt \wedge {\operatorname{wk}_E} = -{\operatorname{wk}_E} \wedge dt$이므로 $F' = dt \wedge {\operatorname{wk}_E} + {\operatorname{fl}_B}$의 전기장은 이 항목의 약속으로는 $-E$입니다. 전기장이 든 항을 $dt \wedge {\operatorname{wk}_E}$로 적은 책의 식을 옮길 때에는 이 부호부터 맞추어야 합니다.
:::

## 확인 질문

:::check[어떤 이에게 전기장이 영벡터이면 다른 이에게도 그런가?]
아닙니다. $E = 0$이고 $B = (0, 0, 1)$이면 $\widehat{F}e_0 = 0$입니다. 그러나 $\mathbf{v} = (\frac{3}{5}, 0, 0)$일 때 $\mathbf{v} \times B = (0, -\frac{3}{5}, 0)$이므로 (4)의 (ii)에 의해 $u$에 대한 전기장은 $(0, 0, -\frac{3}{4}, 0)$입니다.
:::

:::check[움직이는 속도를 어떻게 잡아도 전기장이 영벡터인 장은 무엇인가?]
어떤 점에서 $q(u) = -1$인 모든 미래 벡터 $u$에 대한 전기장이 영벡터인 것은 그 점에서 $F = 0$일 때뿐입니다. $u = e_0$에서 $E = 0$을 얻고, $u = (\gamma, \gamma\mathbf{v})$에서 $\lVert \mathbf{v} \rVert < 1$인 모든 $\mathbf{v}$에 대해 $\mathbf{v} \times B = 0$을 얻습니다. $\mathbf{v}$로 $\frac{1}{2}\mathbf{e}_1$과 $\frac{1}{2}\mathbf{e}_2$를 넣으면 $B = 0$입니다.
:::
