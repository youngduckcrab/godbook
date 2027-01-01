---
title: 로런츠 변환의 분류
title_en: Classification of Lorentz Transformations
aliases: [타원형 로런츠 변환, 포물형 로런츠 변환, 쌍곡형 로런츠 변환, 록소드롬형 로런츠 변환, 제한 로런츠 군의 켤레류, conjugacy classes of the Lorentz group, null rotation, four-screw, loxodromic Lorentz transformation]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "15A21"]
level: undergrad
summary: 항등변환이 아닌 제한 로런츠 변환은 2 × 2 행렬로 들어올린 것의 대각합에 따라 타원형, 포물형, 쌍곡형, 록소드롬형의 네 가지로 나뉜다. 포물형은 빛의 방향 하나를 고정하고 모두 서로 켤레이다. 나머지는 빛의 방향 둘을 고정하고, 한 축의 부스트와 그 축 둘레의 회전의 곱과 켤레이다.
requires: [celestial-sphere, sl2c-to-lorentz-group, sl2c-onto-the-lorentz-group, hermitian-matrices-and-minkowski-space, minkowski-form, causal-vectors, orthochronous-lorentz-group, lorentz-group, lorentz-boost, boost-rotation-decomposition, rotation-about-an-axis, moebius-transformation, extended-complex-plane, special-linear-group, trace-over-a-field, determinant-over-a-field, eigenvalue-over-a-field, complex-field, modulus-of-complex-number, complex-exponential-function, polar-form, unit-circle-parametrization, nth-roots-of-complex-numbers, exponential-function, natural-logarithm, hyperbolic-cosine-and-sine, special-unitary-group]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "2.3.4절, Proposition 2.3.11 과 그 증명, p.67–68"
    checked: original
    note: "출처는 SL₂(ℂ)의 행렬을 부호를 빼고 생각한 것을 3차원 쌍곡공간의 등거리사상으로 읽고, 대각합이 (−2, 2)에 드는지, ±2 인지, 그 밖인지에 따라 타원형, 포물형, 쌍곡형으로 나눈다. 록소드롬형을 따로 두지 않고 쌍곡형에 넣는다. 표준 꼴은 (3)과 (4)의 것과 같은 두 가지 행렬이다. 이 항목은 로런츠 변환으로 읽고, 켤레일 조건 (5)를 더한다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "2.3.3절 Examples, 식 (2.31)–(2.32), p.27; 4.3.1절, 식 (4.9), p.47"
    checked: original
    note: "출처는 셋째 축의 회전과 부스트를 주는 대각행렬을 적는다. (3)의 표준 꼴에 나오는 행렬이며 축과 부호의 약속이 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$\operatorname{SO}^{+}(1, 3)$은 [[orthochronous-lorentz-group|제한 로런츠 군]], $\Phi$는 [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]], $L(\chi, \mathbf{e}_1)$은 [[lorentz-boost|로런츠 부스트]], $\operatorname{Rot}(\mathbf{e}_1, \theta)$는 [[rotation-about-an-axis|축과 각으로 정한 회전]], $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]]의 것이다. 빛의 방향과 $\Lambda_{\mathbb{S}}$는 [[celestial-sphere|천구와 뫼비우스 변환]]의 것이고, $\Lambda_{\mathbb{S}}(y) = y$이면 $\Lambda$가 빛의 방향 $y$를 **고정한다**고 한다. 미래 시간꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. $\Lambda, \Lambda' \in \operatorname{SO}^{+}(1, 3)$이 **켤레**라는 것은 정확히 $\Lambda' = M\Lambda M^{-1}$인 $M \in \operatorname{SO}^{+}(1, 3)$이 있을 때이다.

실수 $\chi$, $\theta$에 대하여
$$
\begin{aligned}
&K(\chi, \theta) \\
&\quad = L(\chi, \mathbf{e}_1)\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}_1, \theta)\bigr)
\end{aligned}
$$
로 쓴다.

**네 유형.** $\Lambda \in \operatorname{SO}^{+}(1, 3)$이고 $\Lambda \ne I_4$라 하자. $\Lambda = \Phi(N)$인 $N \in SL_2(\mathbb{C})$는 부호를 빼고 하나이므로 $\operatorname{tr} N$도 부호를 빼고 하나이다. 실수 여부와 절댓값은 부호와 무관하다. $\Lambda$를

- $\operatorname{tr} N$이 실수이고 $|\operatorname{tr} N| < 2$이면 **타원형 로런츠 변환**,
- $\operatorname{tr} N$이 $2$이거나 $-2$이면 **포물형 로런츠 변환**,
- $\operatorname{tr} N$이 실수이고 $|\operatorname{tr} N| > 2$이면 **쌍곡형 로런츠 변환**,
- $\operatorname{tr} N$이 실수가 아니면 **록소드롬형 로런츠 변환**

이라 한다.

다음이 성립한다. 아래에서 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이고 $\Lambda \ne I_4$이며 $\chi, \theta, \chi', \theta'$은 실수이다.

1. (하나뿐이다) $\Lambda$는 네 유형 가운데 꼭 하나이고, $\Lambda$와 켤레인 것과 $\Lambda^{-1}$은 $\Lambda$와 유형이 같다.
2. (고정하는 방향) $\Lambda$가 고정하는 빛의 방향은 포물형이면 꼭 하나이고 그 밖의 세 유형이면 꼭 둘이다.
3. (포물형이 아닌 것의 표준 꼴) $\Lambda$가 포물형이 아니면 어떤 $K(\chi, \theta)$와 켤레이다. 이때
   - 타원형인 것은 정확히 $\chi = 0$일 때,
   - 쌍곡형인 것은 정확히 $\chi \ne 0$이고 $\theta \in 2\pi\mathbb{Z}$일 때,
   - 록소드롬형인 것은 정확히 $\chi \ne 0$이고 $\theta \notin 2\pi\mathbb{Z}$일 때

   이다.
4. (포물형의 표준 꼴) 포물형 로런츠 변환은 모두 서로 켤레이고, $\Phi\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$과 켤레이다. $\Lambda$가 포물형이면 $(\Lambda - I_4)^2 \ne 0$이고 $(\Lambda - I_4)^3 = 0$이다.
5. (언제 켤레인가) $K(\chi, \theta)$와 $K(\chi', \theta')$이 켤레인 것은 정확히 $\chi' = \chi$이고 $\theta' - \theta \in 2\pi\mathbb{Z}$이거나, $\chi' = -\chi$이고 $\theta' + \theta \in 2\pi\mathbb{Z}$일 때이다.
6. (시간 축을 고정하는 것) $\Lambda w = w$인 미래 시간꼴 벡터 $w$가 있는 것은 정확히 $\Lambda$가 타원형일 때이다.
:::

:::english
Here $\operatorname{SO}^{+}(1, 3)$ is the restricted Lorentz group, $\Phi$ the homomorphism from $SL_2(\mathbb{C})$ to the Lorentz group, $L(\chi, \mathbf{e}_1)$ a boost, $\operatorname{Rot}(\mathbf{e}_1, \theta)$ a rotation about an axis, and $\operatorname{diag}(1, R)$ is as in the definition of the Lorentz group. Light directions and $\Lambda_{\mathbb{S}}$ are as in the description of the celestial sphere; if $\Lambda_{\mathbb{S}}(y) = y$, we say that $\Lambda$ fixes the light direction $y$. Future timelike vectors are as usual. Elements $\Lambda, \Lambda' \in \operatorname{SO}^{+}(1, 3)$ are conjugate if and only if $\Lambda' = M\Lambda M^{-1}$ for some $M \in \operatorname{SO}^{+}(1, 3)$.

For real $\chi$, $\theta$ write
$$
\begin{aligned}
&K(\chi, \theta) \\
&\quad = L(\chi, \mathbf{e}_1)\operatorname{diag}\bigl(1, \operatorname{Rot}(\mathbf{e}_1, \theta)\bigr).
\end{aligned}
$$

**The four types.** Let $\Lambda \in \operatorname{SO}^{+}(1, 3)$ and $\Lambda \ne I_4$. The $N \in SL_2(\mathbb{C})$ with $\Lambda = \Phi(N)$ is unique up to sign, so $\operatorname{tr} N$ is also unique up to sign. Being real and the absolute value do not depend on the sign. We call $\Lambda$

- an elliptic Lorentz transformation if $\operatorname{tr} N$ is real and $|\operatorname{tr} N| < 2$,
- a parabolic Lorentz transformation if $\operatorname{tr} N$ is $2$ or $-2$,
- a hyperbolic Lorentz transformation if $\operatorname{tr} N$ is real and $|\operatorname{tr} N| > 2$,
- a loxodromic Lorentz transformation if $\operatorname{tr} N$ is not real.

The following hold for $\Lambda \in \operatorname{SO}^{+}(1, 3)$ with $\Lambda \ne I_4$ and real $\chi, \theta, \chi', \theta'$.

1. (Exactly one type) $\Lambda$ has exactly one of the four types, and the conjugates of $\Lambda$ and $\Lambda^{-1}$ have the same type as $\Lambda$.
2. (Fixed directions) $\Lambda$ fixes exactly one light direction if it is parabolic and exactly two if it has one of the other three types.
3. (Normal form, not parabolic) If $\Lambda$ is not parabolic, it is conjugate to some $K(\chi, \theta)$. In this case it is
   - elliptic if and only if $\chi = 0$,
   - hyperbolic if and only if $\chi \ne 0$ and $\theta \in 2\pi\mathbb{Z}$,
   - loxodromic if and only if $\chi \ne 0$ and $\theta \notin 2\pi\mathbb{Z}$.
4. (Normal form, parabolic) All parabolic Lorentz transformations are conjugate to each other and to $\Phi\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$. If $\Lambda$ is parabolic, then $(\Lambda - I_4)^2 \ne 0$ and $(\Lambda - I_4)^3 = 0$.
5. (When conjugate) $K(\chi, \theta)$ and $K(\chi', \theta')$ are conjugate if and only if $\chi' = \chi$ and $\theta' - \theta \in 2\pi\mathbb{Z}$, or $\chi' = -\chi$ and $\theta' + \theta \in 2\pi\mathbb{Z}$.
6. (Fixing a time axis) There is a future timelike vector $w$ with $\Lambda w = w$ if and only if $\Lambda$ is elliptic.
:::

## 직관

공간의 회전에는 늘 축이 있습니다. 로런츠 변환에서 축의 노릇을 하는 것은 고정되는 빛의 방향입니다. 하늘의 점 가운데 제자리에 남는 것을 찾는 문제이고, $2 \times 2$ 행렬 쪽에서는 고유벡터를 찾는 문제입니다. $2 \times 2$ 복소 행렬은 고유벡터의 방향이 하나이거나 둘이므로(스칼라 행렬은 빼고) 하늘에는 고정되는 점이 하나이거나 둘입니다.

둘일 때는 두 점을 천구의 마주 보는 두 점 $\mathbf{e}_1$과 $-\mathbf{e}_1$로 옮겨 놓고 볼 수 있습니다. 그러면 남는 일은 이 축 둘레로 돌리는 것과 이 축을 따라 부스트하는 것뿐입니다. 회전만 하면 타원형, 부스트만 하면 쌍곡형, 둘 다 하면 록소드롬형입니다. 록소드롬형 변환을 되풀이하면, 고정되지 않는 별은 축 둘레를 돌면서 한쪽 고정점으로 다가갑니다.

하나일 때가 포물형입니다. 고유벡터가 둘에서 하나로 겹친 경우이고, 이때는 부스트와 회전으로 나누어지는 축이 없습니다. 확장된 복소평면에서 무한원점만 고정하는 평행이동 $z + 1$이 그 본보기입니다.

## 증명

:::idea
$N$의 고윳값은 $\lambda$와 $\lambda^{-1}$이다. 둘이 다르면 $N$을 행렬식이 $1$인 행렬로 대각화하고 $\lambda$를 신속도와 각으로 적는다. 둘이 같으면 $\lambda = \pm 1$이고 $N$은 $\pm\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$과 켤레이다.
:::

:::hint
$N$이 가역행렬 $B$로 대각화되면 $B$의 한 열에 수를 곱하여 $\det B = 1$로 만들 수 있습니다.
:::

:::hint
(4)의 뒤 문장에서는 $E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$로 쓰고 $(I_2 + E)M(I_2 + E)^* - M$을 전개하십시오. $E^2 = 0$입니다.
:::

:::proof
"상의 ($k$)"는 [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]], "뫼비우스의 ($k$)"는 [[moebius-transformation|뫼비우스 변환]]의 번호이다. $N \in SL_2(\mathbb{C})$가 $\Lambda = \Phi(N)$인 행렬이라 하자. $\Lambda \ne I_4$이므로 $N \ne \pm I_2$이다. 0이 아닌 복소수 $\lambda$에 대하여 대각성분이 $\lambda$, $\lambda^{-1}$인 대각행렬을 $D_\lambda$로 쓴다.

**켤레를 $2 \times 2$ 행렬로 옮기기.** 상의 (4)에 의해 $\operatorname{SO}^{+}(1, 3)$의 원소는 모두 $\Phi(B)$, $B \in SL_2(\mathbb{C})$ 꼴이고 $\Phi(B)\Phi(N)\Phi(B)^{-1} = \Phi(BNB^{-1})$이다. 따라서 $\Phi(N)$과 $\Phi(N')$이 켤레인 것은 정확히
$$
\begin{aligned}
&N' = BNB^{-1} \quad \text{또는} \\
&N' = -BNB^{-1}
\end{aligned}
$$
인 $B \in SL_2(\mathbb{C})$가 있을 때이다. (*)

**(1)의 증명.** 네 조건은 복소수 $\operatorname{tr} N$의 경우를 겹치지 않게 모두 나눈 것이다. [[trace-over-a-field|체 위의 대각합]]의 (4)에 의해 $\operatorname{tr}(BNB^{-1}) = \operatorname{tr} N$이므로 (*)에 의해 켤레인 것은 유형이 같다. [[special-linear-group|특수선형군]]의 (4)의 역행렬의 식에서 $\operatorname{tr} N^{-1} = \operatorname{tr} N$이므로 $\Lambda^{-1} = \Phi(N^{-1})$도 그렇다.

**(2)의 증명.** 천구와 뫼비우스 변환의 (4)와 (5)에 의해 $\Lambda$가 고정하는 빛의 방향은 $N$이 정하는 뫼비우스 변환의 고정점과 일대일로 대응한다. $N \ne \pm I_2$이므로 이 변환은 항등함수가 아니고, 뫼비우스의 (5)에 의해 고정점은 하나이거나 둘이며, $N$의 성분이 $a, b, c, d$일 때 하나인 것은 정확히
$$
\begin{aligned}
&(a - d)^2 + 4bc \\
&\quad = (a + d)^2 - 4(ad - bc) \\
&\quad = (\operatorname{tr} N)^2 - 4
\end{aligned}
$$
가 $0$일 때이다. 이것은 $\operatorname{tr} N = \pm 2$라는 것과 같다.

**(3)의 증명.** $\Lambda$가 포물형이 아니면 (2)에 의해 뫼비우스의 (5)의 고정점이 둘이므로 $N$의 일차독립인 고유벡터 $v$, $w$가 있다. $v$, $w$를 열로 하는 행렬의 행렬식은 $0$이 아니므로 $w$를 그 복소수배로 바꾸어 그 행렬 $B$의 행렬식이 $1$이 되게 한다. [[eigenvalue-over-a-field|체 위의 고윳값]]의 (5)에 의해 $N = BDB^{-1}$인 대각행렬 $D$가 있고, $\det D = 1$이므로 $D = D_\lambda$인 $\lambda \ne 0$이 있다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $\lambda/|\lambda| = \exp(i\theta/2)$인 실수 $\theta$가 있고, $|\lambda| = \exp(\chi/2)$인 실수 $\chi$가 있다([[natural-logarithm|자연로그]]). 상의 (5)에 의해 $\Phi(D_\lambda) = K(\chi, \theta)$이므로 $\Lambda$는 $K(\chi, \theta)$와 켤레이다.

이제 $\Lambda$가 $K(\chi, \theta)$와 켤레라 하고 $\lambda = \exp(\chi/2)\exp(i\theta/2)$로 두자. $\Lambda \ne I_4$이므로 $D_\lambda \ne \pm I_2$이고 $\lambda \ne \pm 1$이다. (1)에 의해 $\Lambda$의 유형은 $\operatorname{tr} D_\lambda = \lambda + \lambda^{-1}$로 정해지고
$$
\begin{aligned}
\lambda + \lambda^{-1} &= 2\cosh\tfrac{\chi}{2}\cos\tfrac{\theta}{2} \\
&\quad + 2i\sinh\tfrac{\chi}{2}\sin\tfrac{\theta}{2}
\end{aligned}
$$
이다. $\chi = 0$이면 이 수는 실수 $2\cos\frac{\theta}{2}$이고, $\lambda \ne \pm 1$에서 $\sin\frac{\theta}{2} \ne 0$이므로 절댓값이 $2$보다 작다. $\chi \ne 0$이고 $\theta \in 2\pi\mathbb{Z}$이면 $\sin\frac{\theta}{2} = 0$, $\cos\frac{\theta}{2} = \pm 1$이므로 실수이고 절댓값이 $2\cosh\frac{\chi}{2} > 2$이다. $\chi \ne 0$이고 $\theta \notin 2\pi\mathbb{Z}$이면 허수부가 $0$이 아니다. 세 경우는 겹치지 않고 모든 경우를 덮으며 유형도 겹치지 않으므로 "정확히"가 나온다.

**(4)의 증명.** $\Lambda$가 포물형이면 $N$을 $-N$으로 바꾸어 $\operatorname{tr} N = 2$로 둘 수 있다. $E' = N - I_2$로 두면 $E' \ne 0$이고, $N$의 성분이 $a, b, c, d$일 때 $a + d = 2$와 $ad - bc = 1$에서
$$
\begin{aligned}
(a - 1)^2 + bc &= a^2 - 2a + 1 + ad - 1 \\
&= a(a + d - 2) = 0
\end{aligned}
$$
이다. $d - 1 = -(a - 1)$이므로 $E'^2$의 대각성분은 모두 이 수이고 대각선 밖의 성분은 $b(a + d - 2)$와 $c(a + d - 2)$이다. 따라서 $E'^2 = 0$이다. $E'w \ne 0$인 $w \in \mathbb{C}^2$를 잡고 $v = E'w$로 두면 $E'v = 0$이다. $v$와 $w$는 일차독립이다. $w$가 $v$의 배수이면 $E'w = 0$이고, $v \ne 0$이기 때문이다. $v$와 $w$에 같은 복소수 $\alpha \ne 0$을 곱해도 $E'(\alpha w) = \alpha v$이고, 둘을 열로 하는 행렬의 행렬식은 $\alpha^2$배가 된다. [[nth-roots-of-complex-numbers|복소수의 n제곱근]]에 의해 복소수는 제곱근이 있으므로 이 행렬식이 $1$이 되게 할 수 있다. $v$, $w$를 열로 하는 $B \in SL_2(\mathbb{C})$에서 $Nv = v$, $Nw = v + w$이므로
$$
N = B\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}B^{-1}
$$
이다. (*)에 의해 포물형은 모두 $\Lambda_0 = \Phi\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$과 켤레이고, 따라서 서로 켤레이다.

$M(\Lambda_0 - I_4)^kM^{-1} = (M\Lambda_0M^{-1} - I_4)^k$이므로 뒤 문장은 $\Lambda_0$에서만 보이면 된다. $E = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$로 두면 $E^2 = 0$, $(E^*)^2 = 0$이다. 에르미트 행렬 $M$에 대하여
$$
\begin{aligned}
&(I_2 + E)M(I_2 + E)^* - M \\
&\quad = EM + ME^* + EME^*
\end{aligned}
$$
이다. $M$에 오른쪽의 값을 대응시키는 사상을 $\Delta$라 하자. $E$를 왼쪽에 두 번 곱하거나 $E^*$를 오른쪽에 두 번 곱하면 $0$이므로 $\Delta(\Delta(M)) = 2EME^*$이고 $\Delta(\Delta(\Delta(M))) = 0$이다. 사상 $\Phi$의 정의에 의해 $H((\Lambda_0 - I_4)x) = \Delta(H(x))$이므로 $(\Lambda_0 - I_4)^3 = 0$이다. $M = H(x)$의 $(2, 2)$ 성분은 $x_0 - x_1$이므로 $2EME^*$는 $(1, 1)$ 성분이 $2(x_0 - x_1)$이고 나머지가 $0$인 행렬이다. $x = e_0$에서 영행렬이 아니므로 $(\Lambda_0 - I_4)^2 \ne 0$이다.

**(5)의 증명.** $\lambda = \exp(\chi/2)\exp(i\theta/2)$, $\lambda' = \exp(\chi'/2)\exp(i\theta'/2)$로 두자. (*)와 상의 (5)에 의해 $K(\chi, \theta)$와 $K(\chi', \theta')$이 켤레인 것은 정확히 $D_{\lambda'} = BD_\lambda B^{-1}$이거나 $D_{\lambda'} = -BD_\lambda B^{-1} = BD_{-\lambda}B^{-1}$인 $B \in SL_2(\mathbb{C})$가 있을 때이다. 체 위의 고윳값의 (7)에 의해 닮은 두 행렬은 고윳값이 같으므로, 이때 $\lambda'$은 $\lambda$, $\lambda^{-1}$, $-\lambda$, $-\lambda^{-1}$ 가운데 하나이다. 거꾸로 이 넷 가운데 하나이면 그런 $B$가 있다. $\lambda' = \pm\lambda$이면 $B = I_2$이고, $\lambda' = \pm\lambda^{-1}$이면 $B = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$이다. 이 조건은 $\lambda'^2 = \lambda^2$이거나 $\lambda'^2 = \lambda^{-2}$이라는 것과 같다. $\lambda^2 = \exp(\chi)\exp(i\theta)$이고, 두 복소수가 같은 것은 절댓값이 같고 $\exp(i\theta)$의 자리가 같은 것이므로, 원 𝕋 의 매개화의 (5)에 의해 진술의 두 경우가 된다.

**(6)의 증명.** $\Lambda w = w$인 미래 시간꼴 벡터 $w$가 있으면 양수배로 바꾸어 $q(w) = -1$로 둔다. [[boost-rotation-decomposition|부스트와 회전으로 분해하기]]의 (5)에 의해 $\Lambda = L_w\operatorname{diag}(1, R)L_w^{-1}$인 $R \in \operatorname{SO}(3)$이 있다. 상의 (4)에 의해 $\operatorname{diag}(1, R) = \Phi(p)$인 $p \in SL_2(\mathbb{C})$가 있고, $\Phi(p)e_0 = e_0$이므로 SL(2, ℂ)에서 로런츠 군으로의 (5)에 의해 $p \in \operatorname{SU}(2)$이다. [[special-unitary-group|특수 유니터리 군]]의 (4)에 의해 $p$의 대각성분은 어떤 복소수 $\alpha$와 그 켤레이고 $|\alpha| \le 1$이므로 $\operatorname{tr} p = 2\operatorname{Re}\alpha$는 실수이고 절댓값이 $2$ 이하이다. 절댓값이 $2$이면 $\alpha = \pm 1$이고 나머지 성분이 $0$이어서 $p = \pm I_2$이고, $\operatorname{diag}(1, R) = I_4$에서 $\Lambda = I_4$가 되어 가정에 어긋난다. 따라서 $\Lambda$는 타원형이다.

거꾸로 $\Lambda$가 타원형이면 (3)에 의해 $\Lambda = MK(0, \theta)M^{-1}$인 $M \in \operatorname{SO}^{+}(1, 3)$과 $\theta$가 있다. $K(0, \theta)e_0 = e_0$이므로 $w = Me_0$은 $\Lambda w = w$인 미래 시간꼴 벡터이다.
:::

## 예시와 반례

:::example[두 축의 부스트를 곱하면]
$\Phi\begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$은 첫째 축, $\Phi\Bigl(\frac{1}{4}\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}\Bigr)$은 셋째 축 방향의 신속도 $\ln 4$인 부스트입니다. 두 $2 \times 2$ 행렬의 곱 $\frac{1}{8}\begin{pmatrix} 20 & 12 \\ 3 & 5 \end{pmatrix}$의 대각합은 $\frac{25}{8} > 2$이므로 두 부스트의 곱은 쌍곡형입니다. (3)에 의해 부스트와 켤레이지만, 이 행렬과 그 $-1$배가 에르미트 행렬이 아니므로 부스트는 아닙니다.
:::

:::example[회전이 아니지만 타원형인 것]
$N = \begin{pmatrix} 1 & -2 \\ 1 & -1 \end{pmatrix}$은 행렬식이 $1$이고 대각합이 $0$이므로 $\Phi(N)$은 타원형입니다. $NN^* = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix} \ne I_2$이므로 $e_0$을 고정하지 않아 공간의 회전은 아닙니다. (6)에 의해 고정되는 미래 시간꼴 벡터가 따로 있습니다. $N^2 = -I_2$이므로 $\Phi(N)^2 = I_4$이고, $\Phi(N)$은 그 벡터를 시간 축으로 보면 반 바퀴 회전입니다.
:::

:::counterexample[$4 \times 4$ 행렬의 대각합만으로는 유형을 알 수 없다]
$N = \begin{pmatrix} i(1 + \sqrt{2}) & 0 \\ 0 & i(1 - \sqrt{2}) \end{pmatrix}$은 행렬식이 $-(1 - 2) = 1$이고 대각합이 $2i$입니다. 대각합이 실수가 아니므로 $\Phi(N)$은 록소드롬형이고 $\operatorname{tr} \Phi(N) = |2i|^2 = 4$입니다. 포물형 로런츠 변환의 대각합도 $|\pm 2|^2 = 4$이고 항등행렬의 대각합도 $4$입니다. $\operatorname{tr} \Phi(N)$은 $|\operatorname{tr} N|$만 알려 주고 $\operatorname{tr} N$이 실수인지는 알려 주지 않습니다.
:::

## 확인 질문

:::check[포물형 로런츠 변환이 부스트이거나 공간의 회전일 수 있는가?]
없습니다. 부스트 $L(\chi, \mathbf{e})$는 $\mathbf{e}$와 $-\mathbf{e}$를, $\mathbf{e}$를 축으로 하는 회전도 $\mathbf{e}$와 $-\mathbf{e}$를 빛의 방향으로 고정합니다. 포물형이 고정하는 방향은 하나뿐입니다.
:::

:::check[$K(\chi, \theta)$와 $K(\chi, -\theta)$는 언제 켤레인가?]
(5)에 의해 $2\theta \in 2\pi\mathbb{Z}$이거나 $\chi = 0$일 때입니다. 회전만 하는 경우에는 축을 뒤집어 보면 반대로 도는 회전이 되지만, 부스트가 함께 있고 $\theta$가 $\pi$의 정수배가 아니면 나아가는 방향에 대해 오른쪽으로 도는 것과 왼쪽으로 도는 것이 구별됩니다.
:::
