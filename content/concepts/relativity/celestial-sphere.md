---
title: 천구와 뫼비우스 변환
title_en: The Celestial Sphere and Möbius Transformations
aliases: [천구, 빛의 방향의 구면, 로런츠 변환과 뫼비우스 변환, celestial sphere, sphere of light directions, Lorentz group and Möbius group]
kind: theorem
field: relativity
msc: ["83A05", "51B10", "30C35"]
level: undergrad
summary: 미래로 가는 빛의 방향 전체는 단위구면을 이루고, 시간 방향을 지키는 로런츠 변환은 이 구면의 전단사를 준다. 구면을 확장된 복소평면과 한 회전만큼 돌려 맞추면 행렬 N 이 주는 로런츠 변환은 N 이 정하는 뫼비우스 변환이 된다. 그래서 제한 로런츠 군은 뫼비우스 변환의 군과 동형이다.
requires: [hermitian-matrices-and-minkowski-space, sl2c-to-lorentz-group, sl2c-onto-the-lorentz-group, minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, conjugate-transpose, special-linear-group, norm-in-complex-inner-product-space, norm-in-inner-product-space, unit-sphere-in-rn, rotation-group, orthogonal-matrix, determinant, projective-plane-over-a-field, extended-complex-plane, stereographic-projection, moebius-transformation, homeomorphism, continuity-of-maps-into-rn, group-isomorphism, injective-surjective-bijective]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "3.3.1절 Stereographic coordinates, 식 (3.17)–(3.20), p.35–36; 3.3.2절, 식 (3.23)–(3.25), p.38; 4.1절 Notion of celestial spheres, p.40–42; 4.2절 Lorentz transformations acting on celestial spheres, 식 (4.5), p.44, 식 (4.8)과 그 뒤의 Remark, p.46; 4.3절, p.47"
    checked: original
    note: "출처의 천구는 관찰자가 바라볼 수 있는 방향 전체이고, 반지름을 한없이 키운 구면으로 정의한다. p.42 의 Remark 는 한 점을 지나는 과거 쪽 빛꼴 방향 전체로 정의하는 길도 있으며 그것이 복소 사영직선이라고 적는다. 이 항목은 뒤의 길을 미래 쪽 방향으로 쓴다. 바라보는 방향과 빛이 가는 방향은 서로 반대이고 그 관계를 (7)에 적는다. 출처는 (4.8)을 극한을 잡아 계산하여 얻고, 이 항목은 열 하나로 만든 에르미트 행렬에서 얻는다. (3)의 배율은 출처의 (4.5)의 함수 F 와 같은 꼴이다. (4)의 구면의 좌표는 출처의 입체사영 (3.17)과 (3.19)에 해당하고, 사영의 중심으로 삼는 점과 축의 자리가 다르다. 확인 질문 '회전은 천구에 무엇을 하는가?'는 p.47 의 첫 문단과 같은 대상이다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $3$인 민코프스키 공간 $\mathbb{R}^{1+3}$과 $x = (x_0, \mathbf{x})$는 [[minkowski-form|민코프스키 공간]], 미래 빛꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $\operatorname{O}^{+}(1, 3)$과 $\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $\ell(v)$는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 것이다. $\mathbb{S}^2 \subseteq \mathbb{R}^3$은 [[unit-sphere-in-rn|단위구면]]이고 $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$은 $\mathbb{R}^3$의 표준기저이다. $\mathbb{P}^1(\mathbb{C})$와 $\jmath(z) = [z : 1]$, 무한원점 $[1 : 0]$, $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$는 [[extended-complex-plane|확장된 복소평면]], $NP = [Nv]$와 뫼비우스 변환은 [[moebius-transformation|뫼비우스 변환]]의 것이다.

**빛의 방향과 천구.** $k = (k_0, \mathbf{k})$가 미래 빛꼴 벡터이면 $\lVert \mathbf{k} \rVert = k_0 > 0$이므로 $\mathbf{k}/k_0 \in \mathbb{S}^2$이다. 이것을 $k$의 **빛의 방향**이라 한다. $\mathbb{S}^2$를 빛의 방향 전체의 집합으로 볼 때 **천구**(celestial sphere)라 한다.

**천구에 주는 함수.** $\Lambda \in \operatorname{O}^{+}(1, 3)$이고 $y \in \mathbb{S}^2$이면 $(1, y)$는 미래 빛꼴 벡터이고 $\Lambda(1, y)$도 그렇다. $\Lambda(1, y)$의 빛의 방향을 $\Lambda_{\mathbb{S}}(y)$로 쓴다. 이렇게 정한 함수 $\Lambda_{\mathbb{S}} : \mathbb{S}^2 \to \mathbb{S}^2$를 **$\Lambda$가 천구에 주는 함수**라 한다.

**확장된 복소평면과의 대응.** $P = [v] \in \mathbb{P}^1(\mathbb{C})$일 때 $\ell(v)$의 빛의 방향을 $\operatorname{Dir}(P)$로 쓴다.

다음이 성립한다. 아래에서 $\Lambda, M \in \operatorname{O}^{+}(1, 3)$, $N \in SL_2(\mathbb{C})$, $P \in \mathbb{P}^1(\mathbb{C})$이고 $z$는 복소수이다.

1. (방향이 같다는 것) 모든 $y \in \mathbb{S}^2$는 $(1, y)$의 빛의 방향이다. 두 미래 빛꼴 벡터 $k$, $k'$의 빛의 방향이 같은 것은 정확히 $k' = ck$인 실수 $c > 0$이 있을 때이다. 특히 $\operatorname{Dir}(P)$는 대표 $v$와 무관하다.
2. (작용) $(\Lambda M)_{\mathbb{S}} = \Lambda_{\mathbb{S}} \circ M_{\mathbb{S}}$이고 $(I_4)_{\mathbb{S}}$는 항등함수이다. $\Lambda_{\mathbb{S}}$는 전단사이고 역함수는 $(\Lambda^{-1})_{\mathbb{S}}$이다.
3. (배율) $k$가 미래 빛꼴 벡터이면 $\Lambda k$의 빛의 방향은 $k$의 빛의 방향에서의 $\Lambda_{\mathbb{S}}$의 값이다. $v \ne 0$이고 $k = c\,\ell(v)$, $c > 0$이면 $\Phi(N)k$의 시간 성분은 $k_0$의 $\lVert Nv \rVert^2/\lVert v \rVert^2$배이다.
4. (구면의 좌표) $\operatorname{Dir} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$는 위상동형사상이고
   $$
   \begin{aligned}
   \operatorname{Dir}(P) &= W\operatorname{Sph}(P), \\
   W &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{pmatrix} \in \operatorname{SO}(3)
   \end{aligned}
   $$
   이다. 특히 $\operatorname{Dir}([1 : 0]) = \mathbf{e}_1$이고
   $$
   \begin{aligned}
   &\operatorname{Dir}(\jmath(z)) \\
   &\quad = \frac{1}{|z|^2 + 1}\bigl(|z|^2 - 1, \\
   &\qquad\qquad -2\operatorname{Im} z,\ 2\operatorname{Re} z\bigr)
   \end{aligned}
   $$
   이다.
5. (뫼비우스 변환) $\Phi(N)_{\mathbb{S}}(\operatorname{Dir}(P)) = \operatorname{Dir}(NP)$이다.
6. (군의 동형) $\Lambda \in \operatorname{SO}^{+}(1, 3)$에 $\mathbb{P}^1(\mathbb{C})$의 함수 $\operatorname{Dir}^{-1} \circ \Lambda_{\mathbb{S}} \circ \operatorname{Dir}$을 대응시키는 것은 $\operatorname{SO}^{+}(1, 3)$에서 뫼비우스 변환 전체의 군으로 가는 [[group-isomorphism|동형사상]]이다. 특히 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이고 $\Lambda_{\mathbb{S}}$가 항등함수이면 $\Lambda = I_4$이다.
7. (보이는 방향) $s \in \mathbb{S}^2$일 때 $-s$를 빛의 방향으로 하는 빛의 **보이는 방향**을 $s$라 한다. $\Lambda$는 보이는 방향 $s$를 $-\Lambda_{\mathbb{S}}(-s)$로 옮긴다. 보이는 방향을 $s = \operatorname{Dir}(P)$로 적으면
   $$
   \begin{aligned}
   &-\Phi(N)_{\mathbb{S}}(-\operatorname{Dir}(P)) \\
   &\quad = \operatorname{Dir}\bigl((N^*)^{-1}P\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
On Minkowski space $\mathbb{R}^{1+3}$ with three space dimensions, $x = (x_0, \mathbf{x})$, future lightlike vectors, and the groups $\operatorname{O}^{+}(1, 3)$ and $\operatorname{SO}^{+}(1, 3)$ are as usual. The vectors $\ell(v)$ are as in the description of Minkowski space by Hermitian matrices, and $\Phi$ is the homomorphism from $SL_2(\mathbb{C})$ to the Lorentz group. The set $\mathbb{S}^2 \subseteq \mathbb{R}^3$ is the unit sphere and $\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$ is the standard basis of $\mathbb{R}^3$. The space $\mathbb{P}^1(\mathbb{C})$, $\jmath(z) = [z : 1]$, the point at infinity $[1 : 0]$ and $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$ are those of the extended complex plane, and $NP = [Nv]$ is as in the definition of Möbius transformations.

**Light directions and the celestial sphere.** If $k = (k_0, \mathbf{k})$ is a future lightlike vector, then $\lVert \mathbf{k} \rVert = k_0 > 0$, so $\mathbf{k}/k_0 \in \mathbb{S}^2$. This is the light direction of $k$. Regarded as the set of all light directions, $\mathbb{S}^2$ is called the celestial sphere.

**The function on the celestial sphere.** If $\Lambda \in \operatorname{O}^{+}(1, 3)$ and $y \in \mathbb{S}^2$, then $(1, y)$ is a future lightlike vector and so is $\Lambda(1, y)$. The light direction of $\Lambda(1, y)$ is written $\Lambda_{\mathbb{S}}(y)$. The function $\Lambda_{\mathbb{S}} : \mathbb{S}^2 \to \mathbb{S}^2$ defined in this way is the function given by $\Lambda$ on the celestial sphere.

**The correspondence with the extended complex plane.** For $P = [v] \in \mathbb{P}^1(\mathbb{C})$ the light direction of $\ell(v)$ is written $\operatorname{Dir}(P)$.

The following hold for $\Lambda, M \in \operatorname{O}^{+}(1, 3)$, $N \in SL_2(\mathbb{C})$, $P \in \mathbb{P}^1(\mathbb{C})$ and a complex number $z$.

1. (Equal directions) Every $y \in \mathbb{S}^2$ is the light direction of $(1, y)$. Two future lightlike vectors $k$, $k'$ have the same light direction if and only if $k' = ck$ for some real $c > 0$. In particular $\operatorname{Dir}(P)$ does not depend on the representative $v$.
2. (Action) $(\Lambda M)_{\mathbb{S}} = \Lambda_{\mathbb{S}} \circ M_{\mathbb{S}}$, and $(I_4)_{\mathbb{S}}$ is the identity function. The function $\Lambda_{\mathbb{S}}$ is a bijection with inverse $(\Lambda^{-1})_{\mathbb{S}}$.
3. (Scaling factor) If $k$ is a future lightlike vector, the light direction of $\Lambda k$ is the value of $\Lambda_{\mathbb{S}}$ at the light direction of $k$. If $v \ne 0$ and $k = c\,\ell(v)$ with $c > 0$, then the time component of $\Phi(N)k$ is $\lVert Nv \rVert^2/\lVert v \rVert^2$ times $k_0$.
4. (Coordinates on the sphere) $\operatorname{Dir} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$ is a homeomorphism and
   $$
   \begin{aligned}
   \operatorname{Dir}(P) &= W\operatorname{Sph}(P), \\
   W &= \begin{pmatrix} 0 & 0 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{pmatrix} \in \operatorname{SO}(3).
   \end{aligned}
   $$
   In particular $\operatorname{Dir}([1 : 0]) = \mathbf{e}_1$ and
   $$
   \begin{aligned}
   &\operatorname{Dir}(\jmath(z)) \\
   &\quad = \frac{1}{|z|^2 + 1}\bigl(|z|^2 - 1, \\
   &\qquad\qquad -2\operatorname{Im} z,\ 2\operatorname{Re} z\bigr).
   \end{aligned}
   $$
5. (Möbius transformations) $\Phi(N)_{\mathbb{S}}(\operatorname{Dir}(P)) = \operatorname{Dir}(NP)$.
6. (Isomorphism of groups) Assigning to $\Lambda \in \operatorname{SO}^{+}(1, 3)$ the function $\operatorname{Dir}^{-1} \circ \Lambda_{\mathbb{S}} \circ \operatorname{Dir}$ on $\mathbb{P}^1(\mathbb{C})$ is an isomorphism from $\operatorname{SO}^{+}(1, 3)$ to the group of all Möbius transformations. In particular, if $\Lambda \in \operatorname{SO}^{+}(1, 3)$ and $\Lambda_{\mathbb{S}}$ is the identity function, then $\Lambda = I_4$.
7. (Apparent directions) For $s \in \mathbb{S}^2$, the light with light direction $-s$ is said to have apparent direction $s$. The transformation $\Lambda$ moves the apparent direction $s$ to $-\Lambda_{\mathbb{S}}(-s)$. If the apparent direction is written $s = \operatorname{Dir}(P)$, then
   $$
   \begin{aligned}
   &-\Phi(N)_{\mathbb{S}}(-\operatorname{Dir}(P)) \\
   &\quad = \operatorname{Dir}\bigl((N^*)^{-1}P\bigr).
   \end{aligned}
   $$
:::

## 직관

밤하늘의 별 하나를 본다는 것은 그 별에서 온 빛 한 줄기가 눈에 들어온다는 뜻입니다. 빛의 밝기나 색을 잊고 방향만 남기면 별마다 구면의 점이 하나씩 정해집니다. 별을 볼 때 눈이 향하는 쪽과 빛이 가는 쪽은 서로 반대입니다. 계산에는 빛이 가는 쪽이 편하므로 그것을 빛의 방향이라 부르고, 눈이 향하는 쪽은 보이는 방향이라고 따로 부릅니다.

빛 한 줄기는 복소수 둘로 된 열 $v$로 적을 수 있었습니다. 방향만 남긴다는 것은 $v$의 크기를 잊는다는 것이고, 그러면 $[v_1 : v_2]$, 곧 확장된 복소평면의 점이 남습니다. 로런츠 변환이 $v$에 행렬 $N$을 곱하는 일이었으니 점 $[v]$에는 뫼비우스 변환을 하는 일이 됩니다. $4$차원 시공간의 대칭이 복소수 하나의 분수식으로 바뀌는 것입니다.

구면의 좌표를 잡는 방법은 책마다 다릅니다. 여기서는 $\mathbf{e}_1$ 방향이 무한원점에, 그 반대 방향이 $0$에 놓입니다. 행렬 $W$는 이 배치를 [[stereographic-projection|입체사영]]의 배치로 돌려 맞추는 반 바퀴 회전일 뿐입니다.

## 증명

:::idea
$\Phi(N)\ell(v) = \ell(Nv)$이므로 빛의 방향만 보면 $[v]$가 $[Nv]$로 간다. $\operatorname{Dir}$과 $\operatorname{Sph}$의 관계는 성분을 견주면 나오고, 군의 동형은 행렬식이 $1$인 행렬이 로런츠 변환과 뫼비우스 변환을 모두 부호만 빼고 정한다는 것에서 나온다.
:::

:::hint
$SL_2(\mathbb{C})$의 어떤 두 행렬이 같은 로런츠 변환을 줍니까? 어떤 두 행렬이 같은 뫼비우스 변환을 줍니까?
:::

:::proof
"행렬의 ($k$)"는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]], "뫼비우스의 ($k$)"는 [[moebius-transformation|뫼비우스 변환]]의 번호이다. $\Lambda(1, y)$가 미래 빛꼴 벡터인 것은 [[lorentz-group|로런츠 군]]의 (4)와 시간 방향을 지키는 로런츠 변환의 (2)에 의한다.

**(1)의 증명.** $(1, y)$의 빛의 방향은 $y$이다. $k$의 빛의 방향이 $y$이면 $k = k_0(1, y)$이므로, $k'$의 빛의 방향도 $y$이면 $k' = (k'_0/k_0)k$이다. 거꾸로 $c > 0$이면 $ck$의 빛의 방향은 $c\mathbf{k}/(ck_0) = \mathbf{k}/k_0$이다. $[v] = [v']$이면 $v' = av$인 복소수 $a \ne 0$이 있고 $\ell(v') = |a|^2\ell(v)$이므로 $\operatorname{Dir}$은 대표와 무관하다.

**(2)와 (3)의 증명.** $k$의 빛의 방향이 $y$이면 $k = k_0(1, y)$이고 $\Lambda k = k_0\Lambda(1, y)$이다. (1)에 의해 $\Lambda k$의 빛의 방향은 $\Lambda_{\mathbb{S}}(y)$이다. $k = M(1, y)$에 이것을 쓰면 $(\Lambda M)_{\mathbb{S}}(y) = \Lambda_{\mathbb{S}}(M_{\mathbb{S}}(y))$이다. $I_4$에서는 분명하고, $M = \Lambda^{-1}$로 두면 $\Lambda_{\mathbb{S}}$가 전단사이며 역함수가 적은 대로임을 얻는다. 또 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (6)에 의해 $\Phi(N)c\,\ell(v) = c\,\ell(Nv)$이고 $\ell(v)_0 = \frac{1}{2}\lVert v \rVert^2$이므로 두 시간 성분의 비는 $\lVert Nv \rVert^2/\lVert v \rVert^2$이다.

**(4)의 증명.** $\operatorname{Sph}([v]) = (a, b, c)$라 하면 확장된 복소평면의 정의에서
$$
\begin{aligned}
\lVert v \rVert^2a &= 2\operatorname{Re}(v_1\overline{v_2}), \\
\lVert v \rVert^2b &= 2\operatorname{Im}(v_1\overline{v_2}), \\
\lVert v \rVert^2c &= |v_1|^2 - |v_2|^2
\end{aligned}
$$
이다. $\ell(v)$의 공간 성분을 $\ell(v)_0 = \frac{1}{2}\lVert v \rVert^2$으로 나누면 $(c, -b, a) = W(a, b, c)$이다. $W$는 [[orthogonal-matrix|직교행렬]]이고 [[determinant|행렬식]]은 $1$이다. [[stereographic-projection|입체사영]]의 (1)에 의해 $\operatorname{Sph}$는 위상동형사상이고, $W$는 $\mathbb{S}^2$를 $\mathbb{S}^2$로 보내는 연속인 전단사이며([[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)) $WW = I_3$이므로 역함수도 연속이다. 따라서 $\operatorname{Dir}$은 위상동형사상이다. 나머지 두 식은 입체사영의 (2)의 식에 $W$를 곱한 것이다.

**(5)의 증명.** $P = [v]$이면 $\operatorname{Dir}(P)$는 $\ell(v)$의 빛의 방향이므로, (3)에 의해 왼쪽은 $\Phi(N)\ell(v) = \ell(Nv)$의 빛의 방향이다. 이것은 $\operatorname{Dir}([Nv])$이다.

**(6)의 증명.** 이 대응을 $\Theta$라 하자. [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (4)에 의해 $\Lambda = \Phi(N)$인 $N \in SL_2(\mathbb{C})$가 있고, (5)에 의해 $\Theta(\Lambda)$는 $N$이 정하는 뫼비우스 변환이다. (2)에 의해 $\Theta$는 준동형이다. 뫼비우스의 (4)에 의해 모든 뫼비우스 변환은 어떤 $N \in SL_2(\mathbb{C})$가 정하므로 $\Theta$는 전사이다. $\Theta(\Lambda)$가 항등함수이면 $N$과 $I_2$가 같은 변환을 정하므로 뫼비우스의 (4)에 의해 $N$은 $I_2$이거나 $-I_2$이고, 따라서 $\Lambda = \Phi(N) = I_4$이다. $\Lambda_{\mathbb{S}}$가 항등함수인 것은 정확히 $\Theta(\Lambda)$가 항등함수일 때이므로 마지막 문장이 나온다.

**(7)의 증명.** 보이는 방향이 $s$인 빛의 방향은 $-s$이고, $\Lambda$가 옮긴 빛의 방향은 $\Lambda_{\mathbb{S}}(-s)$이므로 보이는 방향은 $-\Lambda_{\mathbb{S}}(-s)$이다. $v = (v_1, v_2)$에 대하여 $v^{\circ} = (-\overline{v_2}, \overline{v_1})$로 두자. 입체사영의 (4)와 (4)에 의해 $\operatorname{Dir}([v^{\circ}]) = -\operatorname{Dir}([v])$이다. $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하면 $N^*$의 행렬식도 $1$이므로 [[special-linear-group|특수선형군]]의 (4)에 의해
$$
(N^*)^{-1} = \begin{pmatrix} \overline{d} & -\overline{c} \\ -\overline{b} & \overline{a} \end{pmatrix}
$$
이고
$$
\begin{aligned}
(N^*)^{-1}v^{\circ} &= \bigl(-\overline{cv_1 + dv_2}, \\
&\qquad \overline{av_1 + bv_2}\bigr) = (Nv)^{\circ}
\end{aligned}
$$
이다. 모든 $P$는 어떤 $v \ne 0$의 $[v^{\circ}]$이다. 이때 $-\operatorname{Dir}(P) = \operatorname{Dir}([v])$이므로 (5)에 의해
$$
\begin{aligned}
&-\Phi(N)_{\mathbb{S}}(-\operatorname{Dir}(P)) \\
&\quad = -\operatorname{Dir}([Nv]) \\
&\quad = \operatorname{Dir}([(Nv)^{\circ}]) \\
&\quad = \operatorname{Dir}((N^*)^{-1}P)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[위삼각행렬이 천구에서 하는 일]
$N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이 정하는 뫼비우스 변환은 $\jmath(z)$를 $\jmath(z + 1)$로 보내고 $[1 : 0]$을 고정합니다. 따라서 $\Phi(N)$은 빛의 방향 $\mathbf{e}_1$을 그대로 둡니다. $z = 0$의 방향 $-\mathbf{e}_1$은 $z = 1$의 방향 $\operatorname{Dir}(\jmath(1)) = (0, 0, 1) = \mathbf{e}_3$으로 갑니다. 이것을 되풀이하면 $\jmath(m)$의 방향 $\frac{1}{m^2 + 1}(m^2 - 1, 0, 2m)$이 되고, $m$이 커지면 $\mathbf{e}_1$에 한없이 가까워집니다.
:::

:::example[세 축의 방향과 여섯 점]
(4)의 식에 $z = 0$, $1$, $-1$, $i$, $-i$를 넣으면 빛의 방향은 차례로 $-\mathbf{e}_1$, $\mathbf{e}_3$, $-\mathbf{e}_3$, $-\mathbf{e}_2$, $\mathbf{e}_2$입니다. 여기에 무한원점의 방향 $\mathbf{e}_1$을 더하면 좌표축의 여섯 방향이 모두 나옵니다.
:::

:::counterexample[뫼비우스 변환이 아닌 것도 천구에 나타난다]
$\Lambda = \operatorname{diag}(1, 1, -1, 1)$은 $\operatorname{O}^{+}(1, 3)$의 원소이고 $\Lambda_{\mathbb{S}}$는 둘째 좌표의 부호를 바꿉니다. (4)에 의해 이것은 $\jmath(z)$를 $\jmath(\overline{z})$로 보내는 것입니다. 이 함수는 서로 다른 세 점 $[1 : 0]$, $[0 : 1]$, $[1 : 1]$을 고정하지만 $\jmath(i)$를 $\jmath(-i)$로 옮기므로 뫼비우스 변환이 아닙니다. 뫼비우스의 (3)에 의해 세 점에서 항등함수와 같은 뫼비우스 변환은 항등함수뿐이기 때문입니다. (6)은 행렬식이 $1$인 것에 관한 진술입니다.
:::

## 확인 질문

:::check[회전은 천구에 무엇을 하는가?]
$\Lambda = \operatorname{diag}(1, R)$이면 $\Lambda(1, y) = (1, Ry)$이므로 $\Lambda_{\mathbb{S}}(y) = Ry$입니다. 시간 성분이 그대로이므로 (3)의 배율은 모든 방향에서 $1$입니다.
:::

:::check[보이는 방향으로 적으면 왜 $N$이 아니라 $(N^*)^{-1}$이 나오는가?]
$\Phi((N^*)^{-1})$은 $\Phi(N)$의 역행렬의 전치행렬이고, 로런츠 변환에서는 이것이 $J\Phi(N)J$와 같습니다. $J$는 시간 성분의 부호만 바꿉니다. 빛의 방향과 보이는 방향은 공간 성분을 그대로 두고 시간 성분의 부호를 바꾸는 것과 같은 관계이므로, 앞뒤에 $J$가 하나씩 붙습니다.
:::
