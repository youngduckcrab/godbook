---
title: 나비에–스토크스의 삼중선형 형식
title_en: The Trilinear Form of the Navier–Stokes Equations
aliases: [대류항의 형식, 비선형항의 약한 꼴, trilinear form, convective form]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "46E35"]
level: grad
summary: "속도가 속도를 실어 나르는 비선형항을 세 벡터장의 형식으로 적고, 소볼레프 공간에서 뜻을 갖는다는 것과 크기의 어림, 두 자리를 바꾸면 부호가 바뀌는 성질, 약한 극한에서도 살아남는 성질을 증명한다. 정상해와 약한 해의 이론에서 비선형항에 대해 쓰는 사실을 모은 것이다."
requires:
  - solenoidal-spaces
  - multiplication-operators-on-l2-of-an-open-set
  - sobolev-space-h1-zero
  - ladyzhenskaya-and-sobolev-inequalities
  - incompressible-navier-stokes-equations
  - smooth-bump-functions
  - extension-from-a-dense-subspace
  - weighted-am-gm-inequality
  - poincare-wirtinger-inequality-on-a-box
  - weak-derivatives-of-classical-functions
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "3.1절, 정리 3.4 의 증명의 식 (3.7) (p.26), 보조정리 3.5 의 증명 (pp.26–27)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 의 매끄러운 해에서 비선형항이 에너지에 이바지하지 않는다는 것을 부분적분으로 보이고, 두 해의 차에 대한 식을 적는다. (3)과 (4)에 해당한다. 이 항목은 유계 영역과 주기 상자의 소볼레프 공간에서 형식을 정하며, 상수와 증명은 이 사이트에서 썼다."
  - ref: schoeffel-fluid-mechanics
    loc: "§10 의 연습문제의 풀이 (pp.44–45), §14 (p.72)"
    checked: original
    note: "출처는 경계에서 속도가 0 인 흐름의 에너지를 미분하고, 부분적분으로 v·(v·∇)v 의 적분이 0 임을 보인다. 이 항목의 (3)에서 두 벡터장이 같은 경우에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. 벡터장의 원소의 내적과 $\langle \mathsf{D}u, \mathsf{D}v \rangle$, $\operatorname{div} u$, 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\mathbf{H}^1_{\mathrm{per}}(Q)$, 첫 고윳값 $\lambda_1$은 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $\mathsf{M}_g$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다. $X$는 (D)에서 $\mathbf{H}^1_0(\Omega)^n$([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]), (P)에서 $\mathbf{H}^1_{\mathrm{per}}(Q)^n$이고 (P)에서는 $\Omega = Q$이다.

**두 원소의 곱.** (D)에서 $g, h \in \mathbf{H}^1_0(\Omega)$의 곱 $gh \in \mathbf{L}^2(\Omega)$는 [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (5)의 것이다. (P)에서는 모든 주기 다항식 $P$, $R$에서 $(J_QP)(J_QR) = J_Q(PR)$인 연속 쌍선형 사상 $\mathbf{H}^1_{\mathrm{per}}(Q) \times \mathbf{H}^1_{\mathrm{per}}(Q) \to \mathbf{L}^2(Q)$가 정확히 하나 있고, $(g, h)$에서의 그 값을 $gh$로 쓴다.

**형식.** $u, v, w \in X$에 대하여
$$
\begin{aligned}
b(u, v, w) &= -\sum_{i,j=1}^{n}\langle u_jv_i, \mathsf{D}_jw_i \rangle, \\
N(u) &= \Bigl\lVert \sum_{i=1}^{n}u_iu_i \Bigr\rVert^{1/2}
\end{aligned}
$$
로 둔다. $b$를 이 강의에서 **나비에–스토크스의 삼중선형 형식**(trilinear form)이라 부른다. $b$는 세 자리에서 각각 선형이다. 다음이 성립한다.

1. (크기) 모든 $u, v, w \in X$에서
   $$
   |b(u, v, w)| \le N(u)N(v)\lVert \mathsf{D}w \rVert
   $$
   이다. $n$과 틀만으로 정해지는 실수 $c_n$이 있어, (D)에서는 $u \in X$, (P)에서는 $u \in V$일 때
   $$
   N(u)^2 \le c_n\lVert u \rVert^{(4-n)/2}\lVert \mathsf{D}u \rVert^{n/2}
   $$
   이다. (D)에서는 $c_2 = 2^{-1/2}$, $c_3 = 3^{-3/4}$으로 잡을 수 있다. 따라서 $\kappa = c_n\lambda_1^{-(4-n)/4}$으로 두면 모든 $u \in V$에서 $N(u)^2 \le \kappa\lVert \mathsf{D}u \rVert^2$이고, 모든 $u, v, w \in V$에서
   $$
   \begin{aligned}
   &|b(u, v, w)| \\
   &\quad \le \kappa\lVert \mathsf{D}u \rVert\lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert
   \end{aligned}
   $$
   이다.
2. (매끄러운 벡터장) $u = J_\Omega\varphi$, $v = J_\Omega\psi$, $w = J_\Omega\chi$이고 $\varphi$, $\psi$, $\chi$의 성분이 (D)에서는 $C_c^\infty(\Omega)$의 원소, (P)에서는 주기 다항식이며 $\operatorname{div}\varphi = 0$이면
   $$
   b(u, v, w) = \int_\Omega\langle (\varphi \cdot \nabla)\psi, \chi \rangle
   $$
   이다. $(\varphi \cdot \nabla)\psi$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 대류항의 기호이다.
3. (반대칭) $u, v, w \in X$이고 $\operatorname{div} u = 0$이면
   $$
   \begin{gathered}
   b(u, v, w) = -b(u, w, v), \\
   b(u, v, v) = 0
   \end{gathered}
   $$
   이다.
4. (두 흐름의 차) $u, v \in V$이고 $w = u - v$라 하자. 모든 $z \in X$에서
   $$
   \begin{aligned}
   &b(u, u, z) - b(v, v, z) \\
   &\quad = b(w, u, z) + b(v, w, z)
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &b(u, u, w) - b(v, v, w) \\
   &\quad = b(w, u, w) = b(w, v, w), \\
   &b(u, u, v) + b(v, v, u) \\
   &\quad = -b(w, v, w)
   \end{aligned}
   $$
   이다. 또 $|b(w, v, w)| \le N(w)^2\lVert \mathsf{D}v \rVert$이다.
5. (약한 수렴) $V$의 수열 $(u_m)$이 있어 모든 $m$에서 $\lVert \mathsf{D}u_m \rVert \le M$이고, $(u_m)$이 $H$에서 $u$로 수렴하거나 모든 $v \in V$에서 $\langle \mathsf{D}u_m, \mathsf{D}v \rangle$가 $\langle \mathsf{D}u, \mathsf{D}v \rangle$로 수렴하는 $u \in V$가 있다고 하자. 그러면 $u \in V$이고 $\lVert u_m - u \rVert$와 $N(u_m - u)$는 $0$으로 수렴하며, 모든 $v \in X$에서 $b(u_m, u_m, v)$는 $b(u, u, v)$로 수렴한다.
6. (매끄러운 시험장) $\varphi \in \mathcal{V}$이고, 실수 $L_\varphi$가 모든 $x \in \Omega$와 $\xi, \eta \in \mathbb{R}^n$에서 $|\sum_{i,j}\partial_j\varphi_i(x)\xi_j\eta_i| \le L_\varphi|\xi||\eta|$를 만족한다고 하자. 그런 $L_\varphi$가 있고, $u, v \in \mathbf{L}^2(\Omega)^n$에 대하여
   $$
   B_\varphi(u, v) = -\sum_{i,j=1}^{n}\langle \mathsf{M}_{\partial_j\varphi_i}u_j, v_i \rangle
   $$
   로 두면 $|B_\varphi(u, v)| \le L_\varphi\lVert u \rVert\lVert v \rVert$이다. $u, v \in X$이면 $b(u, v, J_\Omega\varphi) = B_\varphi(u, v)$이다.
7. (경계에서 $0$이 아닌 매끄러운 흐름) $U$가 (D)에서는 연속미분가능한 $\Omega \to \mathbb{R}^n$으로 모든 $U_i$와 $\partial_jU_i$가 유계인 것, (P)에서는 $\mathbb{R}^n$에서 연속미분가능하고 모든 좌표에 대하여 주기가 $2\pi$인 것이라 하자. $\operatorname{div} U = 0$이고, 실수 $S$와 $L$이 모든 $x \in \Omega$와 $\xi, \eta \in \mathbb{R}^n$에서 $|U(x)| \le S$, $|\sum_{i,j}\partial_jU_i(x)\xi_j\eta_i| \le L|\xi||\eta|$를 만족한다고 하자. $v, w \in X$이고 $\operatorname{div} w = 0$일 때
   $$
   \begin{aligned}
   b(U, w, v) &= \sum_{i,j=1}^{n}\langle \mathsf{M}_{U_j}\mathsf{D}_jw_i, v_i \rangle, \\
   b(w, U, v) &= \sum_{i,j=1}^{n}\langle \mathsf{M}_{\partial_jU_i}w_j, v_i \rangle, \\
   b(U, U, v) &= \langle J_\Omega(U \cdot \nabla)U, v \rangle
   \end{aligned}
   $$
   로 둔다.
   - (i) $J_\Omega U \in X$이면 이 값들은 위에서 정한 $b$의 값과 같다.
   - (ii) $b(U, w, v) = -b(U, v, w)$이고 $b(U, w, w) = 0$이다. 첫 식에서는 $\operatorname{div} v = 0$도 가정한다. 또 $b(w, U, v) = -\sum_{i,j}\langle \mathsf{M}_{U_i}w_j, \mathsf{D}_jv_i \rangle$이다.
   - (iii) 다음이 성립한다.
     $$
     \begin{aligned}
     |b(U, w, v)| &\le S\lVert \mathsf{D}w \rVert\lVert v \rVert, \\
     |b(w, U, v)| &\le L\lVert w \rVert\lVert v \rVert, \\
     |b(w, U, v)| &\le S\lVert w \rVert\lVert \mathsf{D}v \rVert
     \end{aligned}
     $$
:::

:::english
Let $n \in \{2, 3\}$. The inner products of elements given by vector fields, $\langle \mathsf{D}u, \mathsf{D}v \rangle$, $\operatorname{div} u$, the frames (D) and (P), the triple $(\mathcal{V}, V, H)$, $\mathbf{H}^1_{\mathrm{per}}(Q)$ and $\lambda_1$ are those of the item on the spaces $H$ and $V$. Let $X = \mathbf{H}^1_0(\Omega)^n$ in frame (D), and $X = \mathbf{H}^1_{\mathrm{per}}(Q)^n$ with $\Omega = Q$ in frame (P).

**Products.** In (D), $gh \in \mathbf{L}^2(\Omega)$ is the product of two elements of $\mathbf{H}^1_0(\Omega)$. In (P) there is exactly one continuous bilinear map $\mathbf{H}^1_{\mathrm{per}}(Q)^2 \to \mathbf{L}^2(Q)$ with $(J_QP)(J_QR) = J_Q(PR)$ for periodic polynomials, and $gh$ denotes its value.

**The form.** For $u, v, w \in X$ put $b(u, v, w) = -\sum_{i,j}\langle u_jv_i, \mathsf{D}_jw_i \rangle$ and $N(u) = \lVert \sum_iu_iu_i \rVert^{1/2}$. Then $b$ is linear in each variable.

1. (Size) $|b(u, v, w)| \le N(u)N(v)\lVert \mathsf{D}w \rVert$ on $X$. There is $c_n$, depending only on $n$ and the frame, with $N(u)^2 \le c_n\lVert u \rVert^{(4-n)/2}\lVert \mathsf{D}u \rVert^{n/2}$ for $u \in X$ in (D) and $u \in V$ in (P); in (D) one may take $c_2 = 2^{-1/2}$ and $c_3 = 3^{-3/4}$. With $\kappa = c_n\lambda_1^{-(4-n)/4}$ we get $N(u)^2 \le \kappa\lVert \mathsf{D}u \rVert^2$ and $|b(u, v, w)| \le \kappa\lVert \mathsf{D}u \rVert\lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert$ on $V$.
2. (Smooth fields) If $u, v, w$ are given by fields $\varphi, \psi, \chi$ whose components lie in $C_c^\infty(\Omega)$ in (D), or are periodic polynomials in (P), and $\operatorname{div}\varphi = 0$, then $b(u, v, w) = \int_\Omega\langle (\varphi \cdot \nabla)\psi, \chi \rangle$.
3. (Antisymmetry) If $u, v, w \in X$ and $\operatorname{div} u = 0$, then $b(u, v, w) = -b(u, w, v)$ and $b(u, v, v) = 0$.
4. (The difference of two flows) Let $u, v \in V$ and $w = u - v$. Then $b(u, u, z) - b(v, v, z) = b(w, u, z) + b(v, w, z)$ for $z \in X$, $b(u, u, w) - b(v, v, w) = b(w, u, w) = b(w, v, w)$, $b(u, u, v) + b(v, v, u) = -b(w, v, w)$, and $|b(w, v, w)| \le N(w)^2\lVert \mathsf{D}v \rVert$.
5. (Weak convergence) Let $(u_m)$ be a sequence in $V$ with $\lVert \mathsf{D}u_m \rVert \le M$, and suppose that either $u_m \to u$ in $H$, or $\langle \mathsf{D}u_m, \mathsf{D}v \rangle \to \langle \mathsf{D}u, \mathsf{D}v \rangle$ for all $v \in V$ with some $u \in V$. Then $u \in V$, $\lVert u_m - u \rVert \to 0$, $N(u_m - u) \to 0$, and $b(u_m, u_m, v) \to b(u, u, v)$ for every $v \in X$.
6. (Smooth test fields) Let $\varphi \in \mathcal{V}$, and let $L_\varphi$ satisfy $|\sum_{i,j}\partial_j\varphi_i(x)\xi_j\eta_i| \le L_\varphi|\xi||\eta|$ for all $x$, $\xi$, $\eta$; such $L_\varphi$ exists. Put $B_\varphi(u, v) = -\sum_{i,j}\langle \mathsf{M}_{\partial_j\varphi_i}u_j, v_i \rangle$ for $u, v \in \mathbf{L}^2(\Omega)^n$. Then $|B_\varphi(u, v)| \le L_\varphi\lVert u \rVert\lVert v \rVert$, and $b(u, v, J_\Omega\varphi) = B_\varphi(u, v)$ for $u, v \in X$.
7. (Smooth flows that need not vanish at the boundary) In (D) let $U : \Omega \to \mathbb{R}^n$ be continuously differentiable with bounded $U_i$ and $\partial_jU_i$; in (P) let $U$ be continuously differentiable on $\mathbb{R}^n$ with period $2\pi$ in each coordinate. Let $\operatorname{div} U = 0$, $|U| \le S$ and $|\sum_{i,j}\partial_jU_i\xi_j\eta_i| \le L|\xi||\eta|$ on $\Omega$. For $v, w \in X$ with $\operatorname{div} w = 0$ define $b(U, w, v) = \sum_{i,j}\langle \mathsf{M}_{U_j}\mathsf{D}_jw_i, v_i \rangle$, $b(w, U, v) = \sum_{i,j}\langle \mathsf{M}_{\partial_jU_i}w_j, v_i \rangle$ and $b(U, U, v) = \langle J_\Omega(U \cdot \nabla)U, v \rangle$.
   - (i) If $J_\Omega U \in X$, these agree with the values of $b$ defined above.
   - (ii) $b(U, w, v) = -b(U, v, w)$ if also $\operatorname{div} v = 0$; $b(U, w, w) = 0$; and $b(w, U, v) = -\sum_{i,j}\langle \mathsf{M}_{U_i}w_j, \mathsf{D}_jv_i \rangle$.
   - (iii) $|b(U, w, v)| \le S\lVert \mathsf{D}w \rVert\lVert v \rVert$, $|b(w, U, v)| \le L\lVert w \rVert\lVert v \rVert$ and $|b(w, U, v)| \le S\lVert w \rVert\lVert \mathsf{D}v \rVert$.
:::

## 직관

대류항 $(u \cdot \nabla)u$는 흐름이 자기 속도를 실어 나르는 일을 적은 것입니다. 이 항에 시험장 $w$를 곱해 적분한 것이 $b(u, u, w)$입니다. 세 자리에 서로 다른 벡터장을 넣을 수 있게 해 두면 두 해의 차를 다룰 때 편합니다. 첫 자리는 나르는 흐름, 둘째 자리는 실려 가는 속도, 셋째 자리는 시험장입니다.

정의에서 미분을 $w$에 둔 까닭은 그래야 $u$와 $v$의 곱만 제곱적분가능하면 되기 때문입니다. $\mathbf{H}^1_0$의 원소 둘의 곱이 $\mathbf{L}^2$의 원소라는 것이 라디젠스카야 부등식과 소볼레프 부등식의 내용이고, (1)은 그것을 벡터장에 옮긴 것입니다. 지수를 보면 차원의 차이가 드러납니다. $N(u)^2$은 2차원에서는 $\lVert u \rVert\lVert \mathsf{D}u \rVert$로, 3차원에서는 $\lVert u \rVert^{1/2}\lVert \mathsf{D}u \rVert^{3/2}$으로 눌립니다. 3차원에서는 기울기의 몫이 더 커서, 같은 에너지로 누를 수 있는 것이 적습니다.

(3)은 비선형항이 에너지를 만들지도 없애지도 않는다는 말입니다. 발산이 없는 흐름은 운동에너지를 이곳에서 저곳으로 옮길 뿐입니다. 그래서 $v$를 시험장으로 쓰면 비선형항이 사라지고, 존재를 증명할 때 쓰는 에너지 어림이 선형 문제의 것과 똑같아집니다.

(5)는 약한 극한을 다룹니다. 약하게 수렴하는 두 열의 곱은 일반으로 극한의 곱으로 가지 않습니다. 잘게 떨리는 성분이 곱에서는 평균을 남기기 때문입니다. 기울기가 고르게 눌리면 그런 떨림의 크기가 $0$으로 가므로 곱이 제대로 수렴합니다.

(6)은 시험장이 매끄러우면 기울기가 하나도 필요 없다는 것입니다. 시각에 따르는 문제에서 $\mathbf{L}^2$의 수렴만 알 때 이것을 씁니다. (7)은 벽이 움직이는 흐름처럼 경계에서 $0$이 아닌 바탕 흐름 위에 작은 흐름을 얹을 때 쓰는 꼴입니다.

## 증명

:::idea
매끄러운 벡터장에서 부등식과 부분적분을 확인하고, 두 쪽이 모두 연속이라는 것으로 극한을 잡는다. 주기 상자에서는 다항식에 이웃한 상자까지 걸친 자르는 함수를 곱해, 받침이 콤팩트인 함수의 부등식을 쓴다. 약한 수렴은 $H$의 수렴으로 바꾼 뒤 (1)의 보간으로 $N$을 누른다.
:::

:::hint
$\sum_{i,j}\int\varphi_j^2\psi_i^2$은 $|\varphi|^2$과 $|\psi|^2$의 곱의 적분입니다. 코시–슈바르츠 부등식을 써 보세요.
:::

:::hint
반대칭은 $\partial_j(\varphi_j\psi_i\chi_i)$를 적분한 것에서 나옵니다. $\operatorname{div}\varphi$가 어디에 나타납니까?
:::

:::proof
(D)에서는 성분이 $C_c^\infty(\Omega)$인 벡터장, (P)에서는 성분이 주기 다항식인 벡터장을 **매끄러운 장**이라 부르자. 이들이 주는 원소는 $X$에서 조밀하다. 매끄러운 장의 성분 $\varphi$, $\psi$에서 $\int_\Omega\varphi\,\partial_j\psi = -\int_\Omega\psi\,\partial_j\varphi$이다. $K_2 = \frac12$, $K_3 = \frac{1}{3\sqrt3}$이라 하면 라디젠스카야 부등식과 소볼레프 부등식의 (2)와 (3)에 의해, 모든 $\varphi \in C_c^\infty(\mathbb{R}^n)$에서
$$
\int|\varphi|^4 \le K_n\lVert \varphi \rVert^{4-n}\lVert \partial\varphi \rVert^n \qquad (*)
$$
이다. 여기서 $\lVert \partial\varphi \rVert^2 = \sum_j\int|\partial_j\varphi|^2$이다.

**(P)의 곱.** $W = \{x : \text{모든 } j\text{에서 } -2\pi < x_j < 4\pi\}$라 하고, $0 \le \chi \le 1$이며 $\overline{Q}$에서 $1$인 $\chi \in C_c^\infty(W)$를 하나 잡는다([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]). $|\operatorname{grad}\chi| \le \ell$인 실수 $\ell$을 잡는다. $P$가 주기 다항식이면 $W$는 경계를 빼면 $Q$를 옮긴 $3^n$개의 상자로 나뉘므로
$$
\begin{aligned}
\lVert \chi P \rVert &\le 3^{n/2}\lVert J_QP \rVert, \\
\lVert \partial(\chi P) \rVert &\le 3^{n/2}\bigl(\lVert \mathsf{D}J_QP \rVert \\
&\qquad + \ell\lVert J_QP \rVert\bigr)
\end{aligned}
$$
이다. $\int_QP^4 \le \int(\chi P)^4$이므로 $(*)$에서, $n$만으로 정해지는 실수 $C$가 있어
$$
\begin{aligned}
&\int_QP^4 \le C\lVert J_QP \rVert^{4-n} \\
&\ \cdot \bigl(\lVert J_QP \rVert + \lVert \mathsf{D}J_QP \rVert\bigr)^n \ \ (**)
\end{aligned}
$$
이다. 코시–슈바르츠 부등식에서 $\lVert J_Q(PR) \rVert^2 \le (\int_QP^4)^{1/2}(\int_QR^4)^{1/2}$이므로, $\lVert J_Q(PR) \rVert$는 $J_QP$와 $J_QR$의 $\mathbf{H}^1$의 노름의 곱의 상수배 이하이다. $J_QP$마다 $J_QR$를 $J_Q(PR)$로 보내는 유계 선형사상은 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 $\mathbf{H}^1_{\mathrm{per}}(Q)$ 전체로 하나뿐인 방법으로 늘어나고, 이 연장을 $J_QP$의 유계 선형함수로 보고 같은 (4)를 한 번 더 쓰면 곱이 얻어진다.

**1의 증명.** $\varphi$, $\psi$가 매끄러운 장이면
$$
\begin{aligned}
&\sum_{i,j=1}^{n}\int_\Omega\varphi_j^2\psi_i^2 = \int_\Omega|\varphi|^2|\psi|^2 \\
&\quad \le \Bigl(\int_\Omega|\varphi|^4\Bigr)^{1/2}\Bigl(\int_\Omega|\psi|^4\Bigr)^{1/2}
\end{aligned}
$$
이다. 곱은 $X$의 성분에서 연속이므로 모든 $u, v \in X$에서
$$
\sum_{i,j=1}^{n}\lVert u_jv_i \rVert^2 \le N(u)^2N(v)^2
$$
이고, 코시–슈바르츠 부등식에서 첫 부등식이 나온다.

$g \in \mathbf{H}^1_0(\Omega)$이면 $(*)$에서 극한을 잡아 $\lVert gg \rVert \le K_n^{1/2}\lVert g \rVert^{(4-n)/2}\lVert \mathsf{D}g \rVert^{n/2}$을 얻는다. $u \in X$이면 $N(u)^2 \le \sum_i\lVert u_iu_i \rVert$이므로, [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식과 횔더 부등식]]의 (4)를 지수 $\frac{4}{4-n}$와 $\frac4n$으로 써서
$$
\begin{aligned}
&N(u)^2 \\
&\ \le K_n^{1/2}\sum_{i=1}^{n}\lVert u_i \rVert^{(4-n)/2}\lVert \mathsf{D}u_i \rVert^{n/2} \\
&\ \le K_n^{1/2}\lVert u \rVert^{(4-n)/2}\lVert \mathsf{D}u \rVert^{n/2}
\end{aligned}
$$
이다. $K_2^{1/2} = 2^{-1/2}$이고 $K_3^{1/2} = 3^{-3/4}$이다. (P)에서 $u \in V$이면 $u_i$의 평균은 $0$이고, [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)에 의해 $\lVert u_i \rVert \le 2\lVert \mathsf{D}u_i \rVert$이다. $(**)$에서 극한을 잡고 이것을 넣으면 $\lVert u_iu_i \rVert$가 $\lVert u_i \rVert^{(4-n)/2}\lVert \mathsf{D}u_i \rVert^{n/2}$의 상수배 이하이므로 같은 계산이 된다. 나머지는 $u \in V$일 때 $\lVert u \rVert \le \lambda_1^{-1/2}\lVert \mathsf{D}u \rVert$라는 것에서 나온다.

**2와 3의 증명.** $\varphi$, $\psi$, $\chi$가 매끄러운 장이면 $\int_\Omega\partial_j(\varphi_j\psi_i\chi_i) = 0$이다. $i$, $j$에 대하여 더하면
$$
\begin{aligned}
&\int_\Omega\langle (\varphi \cdot \nabla)\psi, \chi \rangle + \int_\Omega\langle (\varphi \cdot \nabla)\chi, \psi \rangle \\
&\quad = -\int_\Omega(\operatorname{div}\varphi)\langle \psi, \chi \rangle
\end{aligned}
$$
이다. 둘째 적분은 $-b(J_\Omega\varphi, J_\Omega\psi, J_\Omega\chi)$이므로 $\operatorname{div}\varphi = 0$이면 (2)이다. 또 같은 식은
$$
\begin{aligned}
&b(u, v, w) + b(u, w, v) \\
&\quad = \sum_{i=1}^{n}\langle v_iw_i, \operatorname{div} u \rangle
\end{aligned}
$$
가 매끄러운 장에서 성립한다는 뜻이다. 두 쪽은 $X$에서 연속이므로 모든 $u, v, w \in X$에서 성립하고, $\operatorname{div} u = 0$이면 (3)이다. $w = v$로 두면 $2b(u, v, v) = 0$이다.

**4의 증명.** $b(w, u, z) + b(v, w, z) = b(u, u, z) - b(v, u, z) + b(v, u, z) - b(v, v, z)$이므로 첫 식이 성립한다. $z = w$이면 (3)에서 $b(v, w, w) = 0$이고, $b(w, u, w) - b(w, v, w) = b(w, w, w) = 0$이다. (3)에서 $b(u, u, v) = b(u, w, v) = -b(u, v, w)$이고 $b(v, v, u) = b(v, v, w)$이므로 둘을 더하면 $-b(w, v, w)$이다. 마지막으로 $|b(w, v, w)| = |b(w, w, v)|$에 (1)을 쓴다.

**5의 증명.** $(u_m)$이 $H$에서 $u$로 수렴한다고 하자. $c_k(u_m)$은 $c_k(u)$로 수렴하고 모든 $K$에서 $\sum_{k \le K}\lambda_kc_k(u_m)^2 \le M^2$이므로 $\sum_{k \le K}\lambda_kc_k(u)^2 \le M^2$이다. 공간 $H$와 $V$ 항목의 (2)의 (i)에 의해 $u \in V$이고 $\lVert \mathsf{D}u \rVert \le M$이다. 둘째 가정에서는 $v = u$로 두면 $\lVert \mathsf{D}u \rVert^2$이 $M\lVert \mathsf{D}u \rVert$ 이하인 수들의 극한이므로 $\lVert \mathsf{D}u \rVert \le M$이다. $v = e_k$로 두면 $\lambda_kc_k(u_m) \to \lambda_kc_k(u)$이고, 모든 $K$에서
$$
\begin{aligned}
&\lVert u_m - u \rVert^2 \\
&\quad \le \sum_{k=1}^{K}(c_k(u_m) - c_k(u))^2 + \frac{4M^2}{\lambda_{K+1}}
\end{aligned}
$$
이므로 $u_m \to u$가 $H$에서 성립한다. 어느 경우든 (1)에 의해
$$
\begin{aligned}
&N(u_m - u)^2 \\
&\quad \le c_n\lVert u_m - u \rVert^{(4-n)/2}(2M)^{n/2}
\end{aligned}
$$
이므로 $N(u_m - u) \to 0$이다. $b(u_m, u_m, v) - b(u, u, v) = b(u_m - u, u_m, v) + b(u, u_m - u, v)$이고 $N(u_m)^2 \le \kappa M^2$이므로 (1)에 의해 오른쪽은 $0$으로 수렴한다.

**6의 증명.** $\partial_j\varphi_i$는 유계이므로 $L_\varphi$가 있다. $u$, $v$가 성분이 $C_c(\Omega)$의 원소인 벡터장으로 주어지면 $|B_\varphi(u, v)| \le L_\varphi\int_\Omega|u||v| \le L_\varphi\lVert u \rVert\lVert v \rVert$이고, 이들은 조밀하므로 모든 $u, v$에서 부등식이 성립한다. $u$, $v$가 매끄러운 장으로 주어지면 $\langle u_jv_i, J_\Omega\partial_j\varphi_i \rangle = \langle \mathsf{M}_{\partial_j\varphi_i}u_j, v_i \rangle$이고, 두 쪽은 $X$에서 연속이므로 $b(u, v, J_\Omega\varphi) = B_\varphi(u, v)$이다.

**7의 증명.** $g, h \in X_1$이라 하자. $X_1$은 $X$의 성분의 공간이다. 매끄러운 장의 성분 $\varphi$, $\psi$에서 $\int_\Omega\partial_j(U_j\varphi\psi) = 0$이고 두 쪽은 연속이므로, $\operatorname{div} U = 0$에서
$$
\begin{aligned}
&\sum_{j=1}^{n}\langle \mathsf{M}_{U_j}\mathsf{D}_jg, h \rangle \\
&\quad = -\sum_{j=1}^{n}\langle \mathsf{M}_{U_j}g, \mathsf{D}_jh \rangle
\end{aligned}
$$
이다. 성분마다 쓰면 (ii)의 첫 두 식이다. 마찬가지로 $\int_\Omega\partial_j(U_i\varphi\psi) = 0$에서
$$
\begin{aligned}
&\langle \mathsf{M}_{\partial_jU_i}w_j, v_i \rangle \\
&\quad = -\langle \mathsf{M}_{U_i}\mathsf{D}_jw_j, v_i \rangle \\
&\qquad - \langle \mathsf{M}_{U_i}w_j, \mathsf{D}_jv_i \rangle
\end{aligned}
$$
이고, $i$, $j$에 대하여 더하면 $\operatorname{div} w = 0$이므로 (ii)의 셋째 식이다.

(iii)은 6과 같은 논법으로 나온다. 곧 $\mathsf{D}_jw_i$, $w_j$, $v_i$, $\mathsf{D}_jv_i$의 자리에 $C_c(\Omega)$의 함수로 주어진 원소를 넣으면 코시–슈바르츠 부등식에 의해 점마다 부등식이 성립하고, 그런 원소는 조밀하며 두 쪽은 연속이다.

(i)을 보이자. $J_\Omega U \in X$이고 $g$가 매끄러운 장의 성분 $\psi$로 주어진 원소이면 $(J_\Omega U_j)g = \mathsf{M}_{U_j}g$이다. 실제로 매끄러운 장의 성분 $\varphi$가 $X_1$에서 $J_\Omega U_j$에 가까우면 $J_\Omega(\varphi\psi)$는 $(J_\Omega U_j)g$에도, $\psi$가 유계이므로 $\mathsf{M}_\psi J_\Omega U_j = J_\Omega(U_j\psi)$에도 가깝다. 얼마든지 가깝게 잡을 수 있으므로 두 원소는 같다. 두 쪽은 $g \in X_1$에서 연속이므로 모든 $g$에서 등식이 성립한다. 따라서 처음에 정한 $b$로 계산하면 $b(J_\Omega U, w, v) = -\sum_{i,j}\langle \mathsf{M}_{U_j}w_i, \mathsf{D}_jv_i \rangle$이고, 이것은 위의 식에 의해 $\sum_{i,j}\langle \mathsf{M}_{U_j}\mathsf{D}_jw_i, v_i \rangle$이다. $b(w, J_\Omega U, v)$는 $-\sum_{i,j}\langle \mathsf{M}_{U_i}w_j, \mathsf{D}_jv_i \rangle$이므로 (ii)의 셋째 식에 의해 같다. 첫 식에서 $w$ 자리에 $J_\Omega U$를 넣고 $\mathsf{D}_jJ_\Omega U_i = J_\Omega\partial_jU_i$([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1))를 쓰면 셋째 값도 같다.
:::

## 예시와 반례

:::example[주기 상자의 세 흐름]
(P)에서 $n = 2$이고 $u$, $v$, $w$가 차례로
$$
\begin{gathered}
(\sin x_2, 0), \quad (0, \sin x_1), \\
(-\sin x_1\cos x_2, \cos x_1\sin x_2)
\end{gathered}
$$
가 주는 원소라 합니다. 셋 모두 발산이 $0$입니다. $(u \cdot \nabla)v = (0, \sin x_2\cos x_1)$이므로 (2)에 의해
$$
\begin{aligned}
b(u, v, w) &= \int_Q\sin^2x_2\cos^2x_1\,dx \\
&= \pi^2
\end{aligned}
$$
입니다. $(u \cdot \nabla)w$의 둘째 성분은 $-\sin^2x_2\sin x_1$이므로 $b(u, w, v) = -\pi^2$이고, (3)과 맞습니다. 앞의 두 자리를 바꾸면 $b(v, u, w) = -\pi^2$입니다. $b$는 처음 두 자리에 대해 대칭이 아닙니다.
:::

:::counterexample[나르는 흐름에 발산이 있으면 b(u, v, v) 는 0 이 아니다]
(P)에서 $u = (\sin x_1, 0)$과 $v = (0, 1 + \cos x_1)$이 주는 원소를 봅니다. $v$의 발산은 $0$이지만 $\operatorname{div} u = \cos x_1$입니다. 3의 증명의 식에서
$$
\begin{aligned}
&2b(u, v, v) \\
&\quad = \int_Q(1 + \cos x_1)^2\cos x_1\,dx \\
&\quad = 4\pi^2
\end{aligned}
$$
이므로 $b(u, v, v) = 2\pi^2$입니다. 흐름이 모여드는 곳과 퍼지는 곳이 있으면 실어 나르는 것만으로도 크기가 달라집니다.
:::

:::counterexample[기울기가 눌리지 않으면 곱은 극한의 곱으로 가지 않는다]
(P)에서 $u_m$을 $(\sin mx_2, 0)$이 주는 원소라 합니다. $u_m$은 정규직교 기저의 서로 다른 원소의 상수배이므로 $H$에서 $0$으로 약하게 수렴하고 크기는 $\lVert u_m \rVert = \sqrt2\,\pi$입니다. 그런데 모든 $m$에서
$$
\begin{aligned}
&\langle u_{m,1}u_{m,1}, J_Q1 \rangle \\
&\quad = \int_Q\sin^2mx_2\,dx = 2\pi^2
\end{aligned}
$$
이므로 곱은 $0$으로 약하게도 수렴하지 않습니다. 여기서는 $\lVert \mathsf{D}u_m \rVert = m\lVert u_m \rVert$이 유계가 아니라서 (5)의 가정이 깨집니다. 흐름은 평균에서 사라졌는데 흐름의 제곱은 평균에 남습니다.
:::

:::remark[미분을 어느 쪽에 두는가]
$\operatorname{div} u = 0$이면 미분을 $v$에 두고 부호를 바꾸어 적어도 (3)에 의해 같은 값입니다. 수치 방법에서는 두 꼴의 평균을 쓰기도 합니다. 이산 속도는 발산이 정확히 $0$이 아닐 수 있는데, 평균을 쓰면 그때에도 $w = v$에서 $0$이 되기 때문입니다.
:::

## 확인 질문

:::check[b(u, u, u) = 0 이면 비선형항은 방정식에서 아무 일도 하지 않는 것인가?]
아닙니다. 전체 에너지에 이바지하는 몫이 $0$일 뿐입니다. (P)에서 $u$와 $w$가 $(\sin x_2, \sin 2x_1)$과 $(-\sin 2x_1\cos x_2, 2\cos 2x_1\sin x_2)$가 주는 원소이면 $(u \cdot \nabla)u = (\sin 2x_1\cos x_2, 2\sin x_2\cos 2x_1)$이므로
$$
b(u, u, w) = -\pi^2 + 4\pi^2 = 3\pi^2
$$
입니다. 비선형항은 에너지의 합을 바꾸지 않으면서, 처음 흐름에 없던 모양의 흐름으로 에너지를 옮깁니다.
:::

:::check[3차원에서 (1)의 오른쪽에 ‖Du‖ 의 지수가 커진 것이 왜 문제인가?]
시각에 대해 적분할 때 아는 것은 $\lVert \mathsf{D}u \rVert^2$의 적분뿐입니다. 2차원에서는 $N(u)^4 \le c_2^2\lVert u \rVert^2\lVert \mathsf{D}u \rVert^2$이므로 $N(u)^4$의 적분이 눌립니다. 3차원에서는 (1)이 주는 것이 $N(u)^4 \le c_3^2\lVert u \rVert\lVert \mathsf{D}u \rVert^3$이라서 이 어림만으로는 적분이 눌리지 않습니다.
:::
