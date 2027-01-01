---
title: 로런츠 부스트
title_en: Lorentz Boosts
aliases: [부스트, 로런츠 밀기, 신속도, 로런츠 인자, Lorentz boost, pure boost, rapidity, Lorentz factor]
kind: definition
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 길이가 1 인 미래 벡터 u마다, 시간 축을 u로 보내고 u와 시간 축이 만드는 평면에 직교하는 방향은 건드리지 않는 로런츠 변환이 있다. 이것을 부스트라 한다. 신속도 χ로 적으면 같은 방향의 부스트는 χ를 더하는 것으로 합성되고, 속도로 적으면 로런츠 인자 γ가 나온다. 부스트는 대칭이고 양의 정부호인 로런츠 변환과 같다.
requires: [minkowski-form, causal-vectors, pseudo-orthonormal-basis, lorentz-group, orthochronous-lorentz-group, norm-in-inner-product-space, standard-inner-product, extension-to-a-basis, gram-schmidt-process, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, positive-definite-matrix, positive-semidefinite-square-root, determinant-of-product, eigenvalue-and-eigenvector, linear-map-determined-by-basis]
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4.1절, 식 (1.17), p.11; 1.4.2절 Notion of rapidity, 식 (1.18)–(1.19), p.12"
    checked: original
    note: "출처의 부스트는 한 시공간의 점의 좌표를 다른 관성계의 좌표로 바꾸는 행렬이고 첫째 공간 축 방향이며, 시간과 공간이 섞이는 성분의 부호가 음수이다. 이 항목의 L(χ, 𝐞) 는 시간 축을 u 로 보내는 행렬이므로 그 부호가 양수이고, 출처의 행렬은 𝐞 가 첫째 공간 축 방향일 때 이 항목의 L(−χ, 𝐞) 에 해당한다. 신속도와 그 덧셈은 출처 p.12 에 있다. 예시 '좌표를 바꾸는 행렬로 읽기'는 (1.17)과 같은 대상이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.2절 Polar decomposition, 식 (42)–(43), p.16; 식 (47)–(49), p.17; 4.4절 Composing boosts, p.21"
    checked: original
    note: "출처의 (42)의 B 는 이 항목의 L_u 와 성분이 같고, (43)은 고윳값, (49)는 회전과의 관계 (7)이다. 출처는 공간의 차원이 3 일 때를 다룬다. 출처는 p.21 에서 부스트 전체가 부분군을 이루지 않는다고 적으며, 반례 '두 부스트의 곱은 부스트가 아닐 수 있다'와 같은 대상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/LorentzGroup/Boosts/Basic.lean:57, 89, 186, 223; Physlib/Relativity/LorentzGroup/Boosts/Generalized.lean:189"
    checked: original
    note: "Basic.lean 은 좌표축 방향의 부스트를 속도로 정의하고(89행) 전치와 역을 다룬다. 시간과 공간이 섞이는 성분의 부호는 음수이다. Generalized.lean:189 는 길이가 1 인 미래 벡터 둘에서 하나를 다른 하나로 보내는 부스트이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 행렬식이 1인 까닭의 근거와 경계에서 거짓이던 설명 문장 여섯을 고쳤다. 지휘자가 진술·증명과 예시의 값을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]], 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. 나누어 적은 행렬, $\mathbf{b}\mathbf{c}^T$, $\operatorname{diag}(1, Q)$와 $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]], $\operatorname{SO}^{+}(1, n)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $\mathbb{R}^n$의 단위벡터는 [[norm-in-inner-product-space|노름]]이 $1$인 벡터이다.

**부스트.** $u = (u_0, \mathbf{u}) \in \mathbb{R}^{1+n}$이 $q(u) = -1$인 미래 벡터라 하자. 곧 $u_0 = \sqrt{1 + \lVert \mathbf{u} \rVert^2}$이다.
$$
L_u = \begin{pmatrix} u_0 & \mathbf{u}^T \\[6pt] \mathbf{u} & I_n + \dfrac{1}{1 + u_0} \mathbf{u}\mathbf{u}^T \end{pmatrix}
$$
를 $u$의 **부스트**(boost)라 한다. 곧 $x = (x_0, \mathbf{x})$에서 $L_u x$의 시간 성분은 $u_0 x_0 + \langle \mathbf{u}, \mathbf{x} \rangle$이고 공간 성분은
$$
\mathbf{x} + \Bigl(x_0 + \frac{\langle \mathbf{u}, \mathbf{x} \rangle}{1 + u_0}\Bigr)\mathbf{u}
$$
이다.

**신속도.** $\mathbf{e} \in \mathbb{R}^n$이 단위벡터이고 $\chi$가 실수이면 $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$는 $q(u) = -1$인 미래 벡터이다. 이때 $L_u$를 $L(\chi, \mathbf{e})$로 쓰고, $\chi$를 $\mathbf{e}$ 방향의 **신속도**(rapidity)라 한다. 성분으로는
$$
\begin{aligned}
&L(\chi, \mathbf{e}) \\
&= \begin{pmatrix} \cosh \chi & \sinh \chi\, \mathbf{e}^T \\ \sinh \chi\, \mathbf{e} & I_n + (\cosh \chi - 1)\mathbf{e}\mathbf{e}^T \end{pmatrix}
\end{aligned}
$$
이다.

다음이 성립한다. 아래에서 $u$는 $q(u) = -1$인 미래 벡터, $\mathbf{e}$는 단위벡터, $\chi$, $\chi'$은 실수이다.

1. (작용) $\mathbf{y} \in \mathbb{R}^n$이고 $\langle \mathbf{e}, \mathbf{y} \rangle = 0$이면
   $$
   \begin{aligned}
   L(\chi, \mathbf{e})e_0 &= (\cosh \chi, \sinh \chi\, \mathbf{e}), \\
   L(\chi, \mathbf{e})(0, \mathbf{e}) &= (\sinh \chi, \cosh \chi\, \mathbf{e}), \\
   L(\chi, \mathbf{e})(0, \mathbf{y}) &= (0, \mathbf{y})
   \end{aligned}
   $$
   이다.
2. (모든 부스트의 꼴) 모든 $L_u$는 어떤 단위벡터 $\mathbf{e}$와 실수 $\chi \ge 0$의 $L(\chi, \mathbf{e})$이다. $\chi$는 $u$로 정해지고 $\cosh \chi = u_0$이며, $u \ne e_0$이면 $\mathbf{e}$도 정해진다. $L(-\chi, -\mathbf{e}) = L(\chi, \mathbf{e})$이고 $L(0, \mathbf{e}) = L_{e_0} = I_{n+1}$이다.
3. (로런츠 변환) $L_u \in \operatorname{SO}^{+}(1, n)$이고 $L_u e_0 = u$이다. $L_u$는 대칭행렬이고 [[positive-definite-matrix|양의 정부호]]이다. $L_u^{-1} = L_{(u_0, -\mathbf{u})}$이다.
4. (신속도의 합) $L(\chi, \mathbf{e})L(\chi', \mathbf{e}) = L(\chi + \chi', \mathbf{e})$이다. 특히 $L(\chi, \mathbf{e})^{-1} = L(-\chi, \mathbf{e})$이다.
5. (고윳값) $e_0 + (0, \mathbf{e})$와 $e_0 - (0, \mathbf{e})$는 $L(\chi, \mathbf{e})$의 [[eigenvalue-and-eigenvector|고유벡터]]이고 고윳값은 차례로 $\exp(\chi)$와 $\exp(-\chi)$이다. $n \ge 2$이면 $1$도 고윳값이고, 다른 고윳값은 없다.
6. (대칭이고 양의 정부호인 것) $A \in \operatorname{O}(1, n)$이 대칭행렬이고 양의 정부호이면 $A = L_u$이다. 여기서 $u = Ae_0$이다.
7. (회전과의 관계) $Q \in \operatorname{O}(n)$이면
   $$
   \begin{aligned}
   &\operatorname{diag}(1, Q)\, L_u \operatorname{diag}(1, Q)^{-1} \\
   &\quad = L_{(u_0,\, Q\mathbf{u})}
   \end{aligned}
   $$
   이다. 특히 $\operatorname{diag}(1, Q) L(\chi, \mathbf{e}) \operatorname{diag}(1, Q)^{-1} = L(\chi, Q\mathbf{e})$이다.
8. (속도) $u$에 $\mathbf{v} = \mathbf{u}/u_0$을 대응시키는 것은 $q(u) = -1$인 미래 벡터 전체에서 $\{\mathbf{v} \in \mathbb{R}^n : \lVert \mathbf{v} \rVert < 1\}$로 가는 전단사이다. $\lVert \mathbf{v} \rVert < 1$인 $\mathbf{v}$에 대하여 **로런츠 인자**(Lorentz factor)를
   $$
   \gamma = \frac{1}{\sqrt{1 - \lVert \mathbf{v} \rVert^2}}
   $$
   로 두면 $\gamma \ge 1$이고, $\mathbf{v}$에 대응하는 $u$는 $(\gamma, \gamma\mathbf{v})$이다. $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$이면 $\mathbf{v} = \tanh \chi\, \mathbf{e}$이고 $\gamma = \cosh \chi$이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. Partitioned matrices, $\mathbf{b}\mathbf{c}^T$, $\operatorname{diag}(1, Q)$ and $\operatorname{O}(1, n)$ are as in the definition of the Lorentz group, and $\operatorname{SO}^{+}(1, n)$ is the restricted Lorentz group. A unit vector of $\mathbb{R}^n$ is an $\mathbf{e} \in \mathbb{R}^n$ with $\lVert \mathbf{e} \rVert = 1$.

**Boosts.** Let $u = (u_0, \mathbf{u}) \in \mathbb{R}^{1+n}$ be a future vector with $q(u) = -1$, that is, $u_0 = \sqrt{1 + \lVert \mathbf{u} \rVert^2}$. The matrix
$$
L_u = \begin{pmatrix} u_0 & \mathbf{u}^T \\[6pt] \mathbf{u} & I_n + \dfrac{1}{1 + u_0} \mathbf{u}\mathbf{u}^T \end{pmatrix}
$$
is called the **boost** of $u$. In other words, for $x = (x_0, \mathbf{x})$, the time component of $L_u x$ is $u_0 x_0 + \langle \mathbf{u}, \mathbf{x} \rangle$ and its space component is
$$
\mathbf{x} + \Bigl(x_0 + \frac{\langle \mathbf{u}, \mathbf{x} \rangle}{1 + u_0}\Bigr)\mathbf{u} .
$$

**Rapidity.** If $\mathbf{e} \in \mathbb{R}^n$ is a unit vector and $\chi$ is a real number, then $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$ is a future vector with $q(u) = -1$. In this case $L_u$ is written $L(\chi, \mathbf{e})$, and $\chi$ is called the **rapidity** in the direction $\mathbf{e}$. In terms of entries,
$$
\begin{aligned}
&L(\chi, \mathbf{e}) \\
&= \begin{pmatrix} \cosh \chi & \sinh \chi\, \mathbf{e}^T \\ \sinh \chi\, \mathbf{e} & I_n + (\cosh \chi - 1)\mathbf{e}\mathbf{e}^T \end{pmatrix}.
\end{aligned}
$$

The following hold, where $u$ is a future vector with $q(u) = -1$, $\mathbf{e}$ is a unit vector, and $\chi$, $\chi'$ are real numbers.

1. (Action) If $\mathbf{y} \in \mathbb{R}^n$ and $\langle \mathbf{e}, \mathbf{y} \rangle = 0$, then
   $$
   \begin{aligned}
   L(\chi, \mathbf{e})e_0 &= (\cosh \chi, \sinh \chi\, \mathbf{e}), \\
   L(\chi, \mathbf{e})(0, \mathbf{e}) &= (\sinh \chi, \cosh \chi\, \mathbf{e}), \\
   L(\chi, \mathbf{e})(0, \mathbf{y}) &= (0, \mathbf{y}).
   \end{aligned}
   $$
2. (Form of all boosts) Every $L_u$ is $L(\chi, \mathbf{e})$ for some unit vector $\mathbf{e}$ and some real number $\chi \ge 0$. The number $\chi$ is determined by $u$, with $\cosh \chi = u_0$, and $\mathbf{e}$ is determined as well if $u \ne e_0$. We have $L(-\chi, -\mathbf{e}) = L(\chi, \mathbf{e})$ and $L(0, \mathbf{e}) = L_{e_0} = I_{n+1}$.
3. (Lorentz transformation) $L_u \in \operatorname{SO}^{+}(1, n)$ and $L_u e_0 = u$. The matrix $L_u$ is symmetric and positive definite. We have $L_u^{-1} = L_{(u_0, -\mathbf{u})}$.
4. (Addition of rapidities) $L(\chi, \mathbf{e})L(\chi', \mathbf{e}) = L(\chi + \chi', \mathbf{e})$. In particular $L(\chi, \mathbf{e})^{-1} = L(-\chi, \mathbf{e})$.
5. (Eigenvalues) $e_0 + (0, \mathbf{e})$ and $e_0 - (0, \mathbf{e})$ are eigenvectors of $L(\chi, \mathbf{e})$ with eigenvalues $\exp(\chi)$ and $\exp(-\chi)$, respectively. If $n \ge 2$, then $1$ is also an eigenvalue. There are no other eigenvalues.
6. (Symmetric positive definite elements) If $A \in \operatorname{O}(1, n)$ is symmetric and positive definite, then $A = L_u$ with $u = Ae_0$.
7. (Relation to rotations) If $Q \in \operatorname{O}(n)$, then
   $$
   \begin{aligned}
   &\operatorname{diag}(1, Q)\, L_u \operatorname{diag}(1, Q)^{-1} \\
   &\quad = L_{(u_0,\, Q\mathbf{u})}
   \end{aligned}.
   $$
   In particular $\operatorname{diag}(1, Q) L(\chi, \mathbf{e}) \operatorname{diag}(1, Q)^{-1} = L(\chi, Q\mathbf{e})$.
8. (Velocity) Assigning $\mathbf{v} = \mathbf{u}/u_0$ to $u$ gives a bijection from the set of all future vectors $u$ with $q(u) = -1$ to $\{\mathbf{v} \in \mathbb{R}^n : \lVert \mathbf{v} \rVert < 1\}$. For $\mathbf{v}$ with $\lVert \mathbf{v} \rVert < 1$ define the **Lorentz factor**
   $$
   \gamma = \frac{1}{\sqrt{1 - \lVert \mathbf{v} \rVert^2}} .
   $$
   Then $\gamma \ge 1$, and the vector $u$ corresponding to $\mathbf{v}$ is $(\gamma, \gamma\mathbf{v})$. If $u = (\cosh \chi, \sinh \chi\, \mathbf{e})$, then $\mathbf{v} = \tanh \chi\, \mathbf{e}$ and $\gamma = \cosh \chi$.
:::

## 직관

평면의 회전은 두 좌표축을 같은 쪽으로 같은 각만큼 돌립니다. 부스트는 시간 축과 $\mathbf{e}$ 방향의 공간 축이 만드는 평면에서 비슷한 일을 합니다. 다만 두 축을 같은 쪽으로 돌리지 않고, 둘 사이에 있는 빛의 직선 쪽으로 서로 다가가게 합니다. 회전의 코사인과 사인이 쌍곡코사인과 쌍곡사인으로 바뀌고, 각이 하던 일을 신속도가 합니다. 이 평면에 직교하는 방향은 그대로 둡니다.

(5)는 빛의 두 직선 위에서 부스트가 무엇을 하는지를 말합니다. $\chi > 0$이면 $\mathbf{e}$ 쪽으로 가는 빛꼴 벡터는 $\exp(\chi)$배로 늘어나고 반대쪽으로 가는 빛꼴 벡터는 $\exp(-\chi)$배로 줄어듭니다. 두 배율의 곱이 $1$이어서 $q$가 보존됩니다.

속도는 시간이 $1$만큼 흐를 때 공간에서 간 거리입니다. 시간 축 $e_0$을 따라 가만히 있던 것이 부스트를 거치면 $u$ 방향으로 움직이는 것이 되고 그 속도가 $\mathbf{v} = \mathbf{u}/u_0$입니다. 같은 방향의 부스트를 이어서 할 때 속도는 그대로 더해지지 않지만 신속도는 그대로 더해집니다. 아무리 더해도 $\tanh \chi$의 크기는 $1$을 넘지 못하므로 빛의 빠르기에 이르지 못합니다.

## 성질의 증명

:::proof
"군의 ($k$)"는 [[lorentz-group|로런츠 군]], "쌍곡의 ($k$)"는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 번호이다.

**잘 정해진다는 것.** $q(u) = -1$이면 $u_0^2 = 1 + \lVert \mathbf{u} \rVert^2$이고, $u$가 미래 벡터이면 $u_0 > 0$이므로 $1 + u_0 > 0$이다. 쌍곡의 (2)와 (3)에 의해 $(\cosh \chi, \sinh \chi\, \mathbf{e})$에서는 $q = -(\cosh \chi)^2 + (\sinh \chi)^2 = -1$이고 시간 성분이 양수이다. $(\sinh \chi)^2 = (\cosh \chi - 1)(\cosh \chi + 1)$이므로 $L(\chi, \mathbf{e})$의 성분은 적은 대로이다.

**(1)의 증명.** $\langle \mathbf{e}, \mathbf{e} \rangle = 1$, $\langle \mathbf{e}, \mathbf{y} \rangle = 0$과 $(\mathbf{e}\mathbf{e}^T)\mathbf{x} = \langle \mathbf{e}, \mathbf{x} \rangle \mathbf{e}$를 $L(\chi, \mathbf{e})$의 성분에 넣는다.

**(2)의 증명.** $\mathbf{u} \ne \mathbf{0}$이면 $\mathbf{e} = \lVert \mathbf{u} \rVert^{-1}\mathbf{u}$로 두고, [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (5)에 의해 $\sinh \chi = \lVert \mathbf{u} \rVert$인 $\chi > 0$을 잡는다. 그러면 $\mathbf{u} = \sinh \chi\, \mathbf{e}$이고 $u_0^2 = 1 + (\sinh \chi)^2 = (\cosh \chi)^2$이므로 $u_0 = \cosh \chi$이다. $\mathbf{u} = \mathbf{0}$이면 $u = e_0$이고 $\chi = 0$과 아무 단위벡터를 잡는다. $\chi \ge 0$이고 $\mathbf{u} = \sinh \chi\, \mathbf{e}$이면 $\lVert \mathbf{u} \rVert = \sinh \chi$이므로 $\chi$는 $u$로 정해지고, $\chi > 0$이면 $\mathbf{e}$도 정해진다. $L(-\chi, -\mathbf{e})$와 $L(\chi, \mathbf{e})$의 $u$는 쌍곡의 (1)에 의해 같다. $\mathbf{u} = \mathbf{0}$, $u_0 = 1$을 정의에 넣으면 $L_{e_0} = I_{n+1}$이다.

**(3)과 (4)의 증명.** $\mathbf{e}$에서 시작하는 $\mathbb{R}^n$의 정규직교 기저 $\mathbf{e}, \mathbf{y}_2, \dots, \mathbf{y}_n$을 잡는다([[extension-to-a-basis|기저로 늘리기]]의 (2)로 늘린 뒤 [[gram-schmidt-process|그람–슈미트 과정]]의 (2)와 (4)를 쓴다). 그러면 $e_0, (0, \mathbf{e}), (0, \mathbf{y}_2), \dots, (0, \mathbf{y}_n)$은 [[pseudo-orthonormal-basis|유사정규직교 기저]]이고, 이것을 이 증명에서 $\mathcal{B}$라 하자. (1)에 의해 $L(\chi, \mathbf{e})$는 $\mathcal{B}$의 처음 두 항을 $q$의 값이 $-1$과 $1$이고 서로 직교하는 두 벡터로 보낸다. $\eta$의 값은 $-\cosh \chi \sinh \chi + \sinh \chi \cosh \chi = 0$이기 때문이다. 이 둘은 $e_0$과 $(0, \mathbf{e})$의 일차결합이므로 나머지 항 $(0, \mathbf{y}_j)$와도 직교하고, 나머지 항은 그대로이다. 따라서 $\mathcal{B}$의 상은 유사정규직교 기저이고 군의 (5)에 의해 $L(\chi, \mathbf{e}) \in \operatorname{O}(1, n)$이다.

(1)과 쌍곡의 (5)의 덧셈 공식에 의해 $L(\chi, \mathbf{e})L(\chi', \mathbf{e})$와 $L(\chi + \chi', \mathbf{e})$는 $\mathcal{B}$의 각 항을 같은 벡터로 보낸다. $\mathcal{B}$는 기저이므로 [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]에 의해 두 행렬은 같다. $\chi' = -\chi$로 두면 곱이 $L(0, \mathbf{e}) = I_{n+1}$이다. 이것이 (4)이다.

(2)에 의해 $L_u = L(\chi, \mathbf{e})$로 쓰고 $M = L(\chi/2, \mathbf{e})$라 하자. $\mathbf{u}\mathbf{u}^T$의 $(j, k)$ 성분 $u_j u_k$는 $j$, $k$를 바꾸어도 같으므로 부스트는 모두 대칭행렬이다. (4)에 의해 $L_u = MM = M^T M$이고 $M$은 가역이므로 열이 일차독립이어서, [[positive-definite-matrix|양의 정부호 행렬]]의 (9)에 의해 $L_u$는 양의 정부호이다. [[determinant-of-product|곱의 행렬식]]에 의해 $\det L_u = (\det M)^2 > 0$이므로 군의 (3)에 의해 $\det L_u = 1$이고, 첫 성분 $u_0$이 양수이므로 $L_u \in \operatorname{SO}^{+}(1, n)$이다. $L_u$의 첫 열은 $u$이다. $L_u^{-1} = L(-\chi, \mathbf{e})$이고 쌍곡의 (1)에 의해 이것은 $(\cosh \chi, -\sinh \chi\, \mathbf{e}) = (u_0, -\mathbf{u})$의 부스트이다.

**(5)의 증명.** (1)과 쌍곡의 (2)에 의해
$$
\begin{aligned}
&L(\chi, \mathbf{e})\bigl(e_0 \pm (0, \mathbf{e})\bigr) \\
&\quad = (\cosh \chi \pm \sinh \chi)\bigl(e_0 \pm (0, \mathbf{e})\bigr) \\
&\quad = \exp(\pm\chi)\bigl(e_0 \pm (0, \mathbf{e})\bigr)
\end{aligned}
$$
이다. 여기서 $\pm$은 한 식에서 모두 위쪽이거나 모두 아래쪽이다. $n \ge 2$이면 $(0, \mathbf{y}_2)$가 고윳값 $1$의 고유벡터이다. $e_0 + (0, \mathbf{e})$, $e_0 - (0, \mathbf{e})$, $(0, \mathbf{y}_2), \dots, (0, \mathbf{y}_n)$은 $\mathbb{R}^{1+n}$의 기저이고 모두 고유벡터이다. $\lambda$가 고윳값이고 $x \ne 0$이 그 고유벡터이면 $x$를 이 기저로 적었을 때 $0$이 아닌 계수가 있고, 그 항의 고윳값을 $\mu$라 하면 $L(\chi, \mathbf{e})x = \lambda x$의 두 변의 그 계수를 견주어 $\mu = \lambda$를 얻는다.

**(6)의 증명.** $u = Ae_0$이면 $q(u) = q(e_0) = -1$이고, $A$가 양의 정부호이므로 $u_0 = \langle Ae_0, e_0 \rangle > 0$이다. 따라서 $u$는 미래 벡터이고 $L_u$가 정해진다. $L_u^{-1}A$는 $\operatorname{O}(1, n)$의 원소이고 $e_0$을 고정하므로 군의 (6)에 의해 $A = L_u \operatorname{diag}(1, Q)$인 $Q \in \operatorname{O}(n)$이 있다. $A$와 $L_u$가 대칭이고 $\operatorname{diag}(1, Q)\operatorname{diag}(1, Q)^T = I_{n+1}$이므로
$$
\begin{aligned}
AA &= AA^T \\
&= L_u \operatorname{diag}(1, Q)\operatorname{diag}(1, Q)^T L_u \\
&= L_u L_u
\end{aligned}
$$
이다. $A$와 $L_u$는 모두 대칭이고 양의 정부호이므로 [[positive-semidefinite-square-root|양의 준정부호 제곱근]]의 (1)의 유일성에 의해 $A = L_u$이다.

**(7)의 증명.** $x = (x_0, \mathbf{x})$라 하자. $\operatorname{diag}(1, Q)^{-1}x = (x_0, Q^T\mathbf{x})$이고 [[standard-inner-product|표준내적]]의 (4)에 의해 $\langle \mathbf{u}, Q^T\mathbf{x} \rangle = \langle Q\mathbf{u}, \mathbf{x} \rangle$이다. 이것을 $L_u$의 식에 넣고 공간 성분에 $Q$를 곱하면
$$
\mathbf{x} + \Bigl(x_0 + \frac{\langle Q\mathbf{u}, \mathbf{x} \rangle}{1 + u_0}\Bigr)Q\mathbf{u}
$$
이고 시간 성분은 $u_0 x_0 + \langle Q\mathbf{u}, \mathbf{x} \rangle$이다. $\lVert Q\mathbf{u} \rVert = \lVert \mathbf{u} \rVert$이므로 $(u_0, Q\mathbf{u})$도 $q$의 값이 $-1$인 미래 벡터이고, 이것은 그 부스트의 값이다.

**(8)의 증명.** $u_0^2 = 1 + \lVert \mathbf{u} \rVert^2$이므로 $\lVert \mathbf{v} \rVert^2 = 1 - u_0^{-2} < 1$이고 $u_0 = \gamma$, $\mathbf{u} = \gamma \mathbf{v}$이다. 따라서 $u$는 $\mathbf{v}$로 정해진다. 거꾸로 $\lVert \mathbf{v} \rVert < 1$이면 $(\gamma, \gamma\mathbf{v})$에서 $q = -\gamma^2(1 - \lVert \mathbf{v} \rVert^2) = -1$이고 $\gamma > 0$이므로 $\mathbf{v}$에 대응하는 미래 벡터가 있다. $0 < 1 - \lVert \mathbf{v} \rVert^2 \le 1$이므로 $\gamma \ge 1$이다. 마지막 문장은 $\tanh$의 정의이다.
:::

## 예시와 반례

:::example[빛의 0.6배로 움직이는 부스트]
$n = 2$이고 $\mathbf{v} = (\frac{3}{5}, 0)$이라 합시다. $\gamma = 1/\sqrt{1 - \frac{9}{25}} = \frac{5}{4}$이고 $u = (\frac{5}{4}, \frac{3}{4}, 0)$입니다. $\frac{1}{1 + u_0} = \frac{4}{9}$이므로 $1 + \frac{4}{9} \cdot \frac{9}{16} = \frac{5}{4}$이고
$$
L_u = \begin{pmatrix} 5/4 & 3/4 & 0 \\ 3/4 & 5/4 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
입니다. $\exp(\chi) = \frac{5}{4} + \frac{3}{4} = 2$이므로 신속도는 $\ln 2$이고 고윳값은 $2$, $\frac{1}{2}$, $1$입니다. 이 부스트를 두 번 하면 신속도가 $2\ln 2$가 되고 속도의 크기는 $\tanh(2\ln 2) = \frac{16 - 1}{16 + 1} = \frac{15}{17}$입니다. $\frac{6}{5}$가 아닙니다.
:::

:::example[좌표를 바꾸는 행렬로 읽기]
유사정규직교 기저 $L_u e_0, \dots, L_u e_n$에서 잰 점 $x$의 좌표는 $L_u^{-1}x$입니다. (3)에 의해 그 시간 성분은 $u_0 x_0 - \langle \mathbf{u}, \mathbf{x} \rangle = \gamma(x_0 - \langle \mathbf{v}, \mathbf{x} \rangle)$입니다. 물리 책의 로런츠 변환 공식에 나오는 빼기 부호는 이렇게 좌표를 바꾸는 쪽으로 적었기 때문에 생깁니다.
:::

:::counterexample[두 부스트의 곱은 부스트가 아닐 수 있다]
$n = 2$에서 $A = \frac{1}{4}\begin{pmatrix} 5 & 3 & 0 \\ 3 & 5 & 0 \\ 0 & 0 & 4 \end{pmatrix}$와 $B = \frac{1}{4}\begin{pmatrix} 5 & 0 & 3 \\ 0 & 4 & 0 \\ 3 & 0 & 5 \end{pmatrix}$는 신속도가 $\ln 2$이고 방향이 첫째 축과 둘째 축인 부스트입니다. 곱은
$$
AB = \frac{1}{16}\begin{pmatrix} 25 & 12 & 15 \\ 15 & 20 & 9 \\ 12 & 0 & 20 \end{pmatrix}
$$
이고 대칭행렬이 아니므로 (3)에 의해 부스트가 아닙니다. 부스트 전체의 집합은 $n \ge 2$이면 군이 아닙니다.
:::

:::counterexample[대칭인 로런츠 변환이 모두 부스트는 아니다]
$\operatorname{diag}(1, -1, 1, \dots, 1)$은 대칭인 로런츠 변환이고 시간 방향을 지키지만 양의 정부호가 아닙니다. $e_0$을 고정하므로 부스트라면 $L_{e_0} = I_{n+1}$이어야 하는데 그렇지 않습니다. (6)에서 양의 정부호라는 가정이 필요합니다.
:::

## 확인 질문

:::check[$n = 1$이면 부스트는 어떤 행렬인가?]
단위벡터는 $(1)$과 $(-1)$뿐이고 $L(\chi, -\mathbf{e}) = L(-\chi, \mathbf{e})$이므로, 부스트는 $\begin{pmatrix} \cosh \chi & \sinh \chi \\ \sinh \chi & \cosh \chi \end{pmatrix}$ 꼴 전체입니다. 이때는 부스트끼리의 곱이 늘 부스트입니다.
:::

:::check[신속도가 작을 때 속도와 신속도는 얼마나 다른가?]
$\lVert \mathbf{v} \rVert = |\tanh \chi|$입니다. $\chi = 0.1$이면 $\tanh \chi$는 약 $0.0997$로 거의 같습니다. $\chi = 1$이면 약 $0.762$이고 $\chi = 3$이면 약 $0.995$입니다. 빛에 가까워질수록 속도는 거의 변하지 않는데 신속도는 계속 커집니다.
:::
