---
title: SL(2, ℂ)에서 로런츠 군으로
title_en: From SL(2, C) to the Lorentz Group
aliases: [스피너 사상, SL(2 C)의 로런츠 작용, 스핀 준동형, spinor map, homomorphism from SL(2 C) to the Lorentz group]
kind: theorem
field: relativity
msc: ["83A05", "22E43", "20G20"]
level: undergrad
summary: 행렬식이 1 인 2 × 2 복소 행렬 N 이 에르미트 행렬 H 를 NHN* 로 보내는 것은 시간 방향을 지키는 로런츠 변환을 준다. 이것은 연속인 준동형이고 핵은 ±I 뿐이며, 로런츠 변환의 대각합은 N 의 대각합의 절댓값의 제곱이다. 특수 유니터리 행렬에서는 사원수로 만든 공간의 회전이 나온다.
requires: [hermitian-matrices-and-minkowski-space, minkowski-form, causal-vectors, lorentz-group, orthochronous-lorentz-group, special-linear-group, special-unitary-group, unit-quaternions, quaternion, conjugation-by-unit-quaternions, rotation-group, conjugate-transpose, complex-self-adjoint-map, unitary-matrix, matrix-over-a-ring, trace-over-a-field, trace, determinant-over-a-field, determinant-over-a-commutative-ring, complex-field, modulus-of-complex-number, complex-conjugate, matrix-space-metric, group-homomorphism, homomorphism-kernel-and-image, matrix-of-a-linear-map, linear-map, continuous-map]
proof: full
sources:
  - ref: oblak-lorentz-celestial-sphere
    loc: "2.3.2절 The isomorphism, 정리 (2.22)의 증명 가운데 식 (2.25)–(2.28), p.25; 핵의 계산과 Remark 의 식 (2.30), p.26; 2.3.3절, 식 (2.32), p.27"
    checked: original
    note: "출처도 행렬 X 를 SXS† 로 보내는 것에서 준동형을 만들고, 핵은 X 에 단위행렬과 파울리 행렬을 넣어 구한다. 출처는 상이 연결된 로런츠 군에 든다는 것을 SL(2, ℂ)가 연결이라는 것에서 얻는다. 이 항목은 첫 성분이 양수라는 것을 NN* 의 대각합으로 바로 보인다. 출처의 행렬 X 는 축의 배치가 달라 (2.30)의 성분의 자리와 부호가 이 항목의 것과 다르다. 예시 '대각행렬이 주는 부스트'는 (2.32)와 같은 대상이다."
  - ref: physlib-relativity
    loc: "Physlib/Relativity/SL2C/Basic.lean:159, 169, 209, 260, 266, 273; PhyslibAlpha/Relativity/SL2C/Basic.lean:103, 145"
    checked: original
    note: "출처는 로런츠 군의 원소라는 것, 준동형, 대각합으로 쓴 성분의 식, 첫 성분의 식, 시간 방향을 지킨다는 것, 핵이 ±1 이라는 것을 따로 보인다. 켤레전치가 전치행렬로 간다는 것과 부호를 바꾸어도 같다는 것은 뒤의 파일에 있다."
  - ref: odonnell-visser-wigner-rotation
    loc: "5.1절 Explicit approach, 식 (50)–(52), p.19"
    checked: original
    note: "출처는 4-벡터를 에르미트 행렬로 적고, 회전을 나타내는 행렬은 왼쪽에 R, 오른쪽에 그 역행렬을 곱하는 것으로 적는다. (5)에 해당한다. 출처의 (52)에는 회전의 행렬의 사인 자리에 sinh 가 인쇄되어 있다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원이 $3$인 민코프스키 공간 $\mathbb{R}^{1+3}$의 $q$와 표준기저 $e_0, \dots, e_3$은 [[minkowski-form|민코프스키 공간]], 에르미트 행렬 $H(x)$와 $S(a)$, $\ell(v)$와 $vv^*$는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 것이다. $SL_2(\mathbb{C})$는 [[special-linear-group|특수선형군]], $\operatorname{SU}(2)$는 [[special-unitary-group|특수 유니터리 군]], $N^*$는 [[conjugate-transpose|켤레전치]]이다. $\operatorname{diag}(1, R)$은 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, 3)$은 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다. $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$은 [[conjugation-by-unit-quaternions|단위 사원수의 켤레 작용]]의 준동형이다. 복소 행렬의 대각합은 [[trace-over-a-field|체 위의 대각합]], 실행렬의 대각합은 [[trace|대각합]]이고, 행렬의 집합에는 [[matrix-space-metric|행렬 공간의 노름과 거리]]의 거리를 준다.

**로런츠 변환 $\Phi(N)$.** $N \in SL_2(\mathbb{C})$에 대하여, 모든 $x \in \mathbb{R}^{1+3}$에서
$$
H(\Phi(N)x) = N\,H(x)\,N^*
$$
인 $4 \times 4$ 실행렬 $\Phi(N)$이 꼭 하나 있다. 이로써 $SL_2(\mathbb{C})$ 위의 함수 $\Phi$를 정한다.

다음이 성립한다. 아래에서 $N, N' \in SL_2(\mathbb{C})$이고 $\mu$, $\nu$는 $0$부터 $3$까지의 번호이다.

1. (로런츠 변환) $\Phi(N) \in \operatorname{O}^{+}(1, 3)$이다.
2. (준동형) $\Phi(NN') = \Phi(N)\Phi(N')$이다. $\Phi : SL_2(\mathbb{C}) \to \operatorname{O}^{+}(1, 3)$은 연속인 [[group-homomorphism|군 준동형]]이다.
3. (핵) $\Phi(N) = I_4$인 것은 정확히 $N = I_2$이거나 $N = -I_2$일 때이다. 따라서 $\Phi(N) = \Phi(N')$인 것은 정확히 $N' = N$이거나 $N' = -N$일 때이다.
4. (성분과 대각합) $\Phi(N)$의 $(\mu, \nu)$ 성분은
   $$
   \tfrac{1}{2}\operatorname{tr}\bigl(H(e_\mu)\,N\,H(e_\nu)\,N^*\bigr)
   $$
   이다. 또 $\operatorname{tr} \Phi(N) = |\operatorname{tr} N|^2$이고 $\Phi(N^*) = \Phi(N)^T$이다.
5. (회전) $p \in \operatorname{SU}(2)$이면 $\Phi(p) = \operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))$이다. 거꾸로 $\Phi(N)e_0 = e_0$이면 $N \in \operatorname{SU}(2)$이다.
6. (빛꼴 벡터) $v \in \mathbb{C}^2$이면 $\Phi(N)\ell(v) = \ell(Nv)$이다.
:::

:::english
On Minkowski space $\mathbb{R}^{1+3}$ with three space dimensions, $q$ and the standard basis $e_0, \dots, e_3$ are as usual, and $H(x)$, $S(a)$, $\ell(v)$ and $vv^*$ are as in the description of Minkowski space by Hermitian matrices. The group $SL_2(\mathbb{C})$ is the special linear group, $\operatorname{SU}(2)$ the special unitary group, and $N^*$ the conjugate transpose. The matrices $\operatorname{diag}(1, R)$ are as in the definition of the Lorentz group, and $\operatorname{O}^{+}(1, 3)$ is the group of orthochronous Lorentz transformations. The homomorphism $\Phi_{\mathrm{rot}} : \operatorname{SU}(2) \to \operatorname{SO}(3)$ is the conjugation action of the unit quaternions. Traces of complex and of real matrices are as usual, and sets of matrices carry the metric of the space of matrices.

**The Lorentz transformation $\Phi(N)$.** For $N \in SL_2(\mathbb{C})$ there is exactly one real $4 \times 4$ matrix $\Phi(N)$ such that
$$
H(\Phi(N)x) = N\,H(x)\,N^*
$$
for all $x \in \mathbb{R}^{1+3}$. This defines a function $\Phi$ on $SL_2(\mathbb{C})$.

The following hold for $N, N' \in SL_2(\mathbb{C})$ and indices $\mu$, $\nu$ from $0$ to $3$.

1. (Lorentz transformation) $\Phi(N) \in \operatorname{O}^{+}(1, 3)$.
2. (Homomorphism) $\Phi(NN') = \Phi(N)\Phi(N')$. The function $\Phi : SL_2(\mathbb{C}) \to \operatorname{O}^{+}(1, 3)$ is a continuous group homomorphism.
3. (Kernel) $\Phi(N) = I_4$ if and only if $N = I_2$ or $N = -I_2$. Hence $\Phi(N) = \Phi(N')$ if and only if $N' = N$ or $N' = -N$.
4. (Entries and trace) The $(\mu, \nu)$ entry of $\Phi(N)$ is
   $$
   \tfrac{1}{2}\operatorname{tr}\bigl(H(e_\mu)\,N\,H(e_\nu)\,N^*\bigr).
   $$
   Moreover $\operatorname{tr} \Phi(N) = |\operatorname{tr} N|^2$ and $\Phi(N^*) = \Phi(N)^T$.
5. (Rotations) If $p \in \operatorname{SU}(2)$, then $\Phi(p) = \operatorname{diag}(1, \Phi_{\mathrm{rot}}(p))$. Conversely, if $\Phi(N)e_0 = e_0$, then $N \in \operatorname{SU}(2)$.
6. (Lightlike vectors) If $v \in \mathbb{C}^2$, then $\Phi(N)\ell(v) = \ell(Nv)$.
:::

## 직관

에르미트 행렬로 쓴 민코프스키 공간에서 형식 $q$는 행렬식에 빼기 부호를 붙인 것입니다. 그러니 에르미트 행렬을 에르미트 행렬로 보내면서 행렬식을 바꾸지 않는 방법을 찾으면 로런츠 변환이 나옵니다. 양쪽에 $N$과 $N^*$를 곱하는 것이 바로 그런 방법입니다. 행렬식에는 $|\det N|^2 = 1$이 곱해질 뿐입니다.

$N$과 $-N$은 같은 변환을 줍니다. 부호가 왼쪽에서 한 번, 오른쪽에서 한 번 나와 사라지기 때문입니다. 사원수로 회전을 나타낼 때 $q$와 $-q$가 같은 회전을 주던 것과 같은 일이고, (5)는 둘이 실제로 같은 사상임을 말합니다. 유니터리 행렬에서는 $N^* = N^{-1}$이므로 $NHN^*$가 켤레 작용이 되기 때문입니다.

(6)은 이 사상을 벡터 쪽에서 본 것입니다. 빛 한 줄기를 복소수 두 개의 열 $v$로 적어 두면, 로런츠 변환은 그 열에 $N$을 곱하는 것으로 끝납니다. $4 \times 4$ 행렬의 계산이 $2 \times 2$ 행렬의 계산으로 줄어듭니다.

## 증명

:::idea
$NHN^*$가 다시 에르미트이고 행렬식이 같다는 것이 (1)의 핵심이다. 핵은 $H$에 단위행렬을 넣어 $N$이 유니터리임을 안 뒤, 모든 에르미트 행렬과 교환되는 행렬을 찾아 구한다.
:::

:::hint
$\Phi(N) = I_4$이면 모든 에르미트 행렬 $H$에서 $NHN^* = H$입니다. $H = I_2$를 넣으면 무엇을 알 수 있습니까?
:::

:::hint
$\Phi(N)$의 대각합은 네 행렬 $H(e_\mu)NH(e_\mu)$를 더한 것에서 나옵니다. 그 합이 어떤 행렬인지 $N = I_2$와 $N = S(\mathbf{e}_1)$에서 먼저 계산해 보십시오.
:::

:::proof
"행렬의 ($k$)"는 [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 번호이다.

**잘 정해진다는 것.** $M$이 에르미트이면 [[conjugate-transpose|켤레전치]]의 (2)에 의해 $(NMN^*)^* = NM^*N^* = NMN^*$이므로 $NMN^*$도 에르미트이다. 행렬의 (1)에 의해 $x$마다 $H(y) = NH(x)N^*$인 $y$가 꼭 하나 있고, 그 대응은 실수배와 합을 지키므로 $\mathbb{R}^{1+3}$에서 자신으로 가는 [[linear-map|선형사상]]이다. $\Phi(N)$은 그 [[matrix-of-a-linear-map|행렬]]이고, 이 식을 만족하는 행렬은 그것뿐이다.

**(1)의 증명.** $2 \times 2$ 행렬에서 $\det N^*$는 $\det N$의 켤레이므로 $1$이다. 체 위의 행렬식의 곱([[determinant-over-a-field|체 위의 행렬식]]의 (3))과 행렬의 (2)에 의해
$$
\begin{aligned}
q(\Phi(N)x) &= -\det(NH(x)N^*) \\
&= -\det H(x) = q(x)
\end{aligned}
$$
이므로, [[lorentz-group|로런츠 군]]의 (1)에 의해 $\Phi(N) \in \operatorname{O}(1, 3)$이다. $H(e_0) = I_2$이므로 $H(\Phi(N)e_0) = NN^*$이다. 행렬의 (2)에 의해 $\Phi(N)$의 $(0, 0)$ 성분, 곧 $\Phi(N)e_0$의 시간 성분은
$$
\tfrac{1}{2}\operatorname{tr}(NN^*)
$$
이고, 이것은 $N$의 네 성분의 절댓값의 제곱의 합의 절반이다. $N$은 영행렬이 아니므로 이 수는 양수이다.

**(2)의 증명.** 켤레전치의 (2)에 의해 $(NN')^* = N'^*N^*$이므로
$$
\begin{aligned}
H(\Phi(NN')x) &= N\bigl(N'H(x)N'^*\bigr)N^* \\
&= H(\Phi(N)\Phi(N')x)
\end{aligned}
$$
이고, 행렬이 하나로 정해지므로 $\Phi(NN') = \Phi(N)\Phi(N')$이다. 연속은 (4)의 첫 식에서 나온다. 행렬 공간의 노름과 거리의 (4)의 (i)에 의해 $H(e_\mu)NH(e_\nu)N^*$의 대각합은 $N$에 대해 연속이고, 같은 항목의 (3)의 (ii)에 의해 성분이 모두 연속이면 행렬도 연속이다. 이때 값이 실수인 복소수인 함수와 그것을 실숫값으로 읽은 함수의 연속은, 두 실수의 거리와 그것을 복소수로 본 것의 거리가 같으므로 같은 말이다.

**(4)의 첫 식의 증명.** $x \in \mathbb{R}^{1+3}$의 $\mu$번째 성분은 행렬의 (2)의 마지막 식에 $e_\mu$와 $x$를 넣어 $\frac{1}{2}\operatorname{tr}(H(e_\mu)H(x))$이다. $\mu = 0$일 때와 $\mu \ge 1$일 때 모두 그렇다. $x = \Phi(N)e_\nu$를 넣는다.

**(3)의 증명.** $(\pm I_2)M(\pm I_2)^* = M$이므로 $\Phi(\pm I_2) = I_4$이다. 거꾸로 $\Phi(N) = I_4$이면 모든 에르미트 행렬 $M$에서 $NMN^* = M$이다. $M = I_2$를 넣으면 $NN^* = I_2$이고, [[unitary-matrix|유니터리 행렬]]의 (2)에 의해 $N^* = N^{-1}$이다. 따라서 모든 에르미트 행렬 $M$에서 $NM = MN$이다. $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하자. $M = S(\mathbf{e}_1) = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$을 넣고 대각선 밖의 성분을 견주면 $-b = b$, $c = -c$이므로 $b = c = 0$이다. $M = S(\mathbf{e}_3) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$을 넣으면 $a = d$이다. $\det N = a^2 = 1$이므로 $a$는 $1$이거나 $-1$이다.

(2)에 의해 $\Phi(N) = \Phi(N')$인 것은 정확히 $\Phi(N^{-1}N') = I_4$일 때이므로 마지막 문장이 나온다.

**(4)의 나머지의 증명.** 먼저 모든 $2 \times 2$ 복소 행렬 $M$에서
$$
\begin{aligned}
&M + S(\mathbf{e}_1)MS(\mathbf{e}_1) + S(\mathbf{e}_2)MS(\mathbf{e}_2) \\
&\quad + S(\mathbf{e}_3)MS(\mathbf{e}_3) = 2(\operatorname{tr} M)I_2
\end{aligned}
$$
임을 보인다. $M = I_2$이면 행렬의 (3)에 의해 네 항이 모두 $I_2$이고 오른쪽은 $4I_2$이다. $M = S(\mathbf{e}_j)$이면 행렬의 (3)에 의해 $S(\mathbf{e}_j)$와 제곱이 $I_2$인 것을 써서, 첫째 항과 $S(\mathbf{e}_j)$를 양쪽에 곱한 항은 $S(\mathbf{e}_j)$이고 나머지 두 항은 $-S(\mathbf{e}_j)$이다. 합은 영행렬이고 $S(\mathbf{e}_j)$의 대각합도 $0$이다. 일반의 $M$은 에르미트 행렬 $\frac{1}{2}(M + M^*)$와 $\frac{1}{2i}(M - M^*)$에 대하여 앞의 것에 뒤의 것의 $i$배를 더한 것이고, 행렬의 (1)에 의해 에르미트 행렬은 $I_2$, $S(\mathbf{e}_1)$, $S(\mathbf{e}_2)$, $S(\mathbf{e}_3)$의 실수배의 합이다. 등식의 두 변은 $M$에 대해 복소수배와 합을 지키므로 모든 $M$에서 성립한다.

이 등식에 $M = N$을 쓰면, 첫 식에 의해 $\Phi(N)$의 네 대각성분의 합은
$$
\begin{aligned}
\tfrac{1}{2}\operatorname{tr}\bigl(2(\operatorname{tr} N)N^*\bigr) &= \operatorname{tr} N \cdot \operatorname{tr} N^* \\
&= |\operatorname{tr} N|^2
\end{aligned}
$$
이다. 마지막 등호는 [[trace-over-a-field|체 위의 대각합]]의 (6)이다. 또 같은 항목의 (3)에 의해
$$
\begin{aligned}
&\operatorname{tr}\bigl(H(e_\mu)N^*H(e_\nu)N\bigr) \\
&\quad = \operatorname{tr}\bigl(H(e_\nu)NH(e_\mu)N^*\bigr)
\end{aligned}
$$
이다. $N^* \in SL_2(\mathbb{C})$이고 $(N^*)^* = N$이므로 왼쪽의 절반은 $\Phi(N^*)$의 $(\mu, \nu)$ 성분이고 오른쪽의 절반은 $\Phi(N)$의 $(\nu, \mu)$ 성분이다.

**(5)의 증명.** $p \in \operatorname{SU}(2)$이면 $p^* = p^{-1}$이다. $x = (x_0, \mathbf{x})$에서 행렬의 (3)과 단위 사원수의 켤레 작용의 (1)에 의해
$$
\begin{aligned}
pH(x)p^* &= x_0I_2 - i\,p\,\widehat{\mathbf{x}}\,p^{-1} \\
&= x_0I_2 - i\,\bigl(\Phi_{\mathrm{rot}}(p)\mathbf{x}\bigr)^{\wedge} \\
&= H\bigl(x_0, \Phi_{\mathrm{rot}}(p)\mathbf{x}\bigr)
\end{aligned}
$$
이다. 거꾸로 $\Phi(N)e_0 = e_0$이면 $NN^* = H(e_0) = I_2$이므로 $N$은 유니터리이고, $\det N = 1$이므로 $N \in \operatorname{SU}(2)$이다.

**(6)의 증명.** 행렬의 (4)에 의해 $H(\ell(v)) = vv^*$이므로
$$
\begin{aligned}
H(\Phi(N)\ell(v)) &= Nvv^*N^* \\
&= (Nv)(Nv)^* \\
&= H(\ell(Nv))
\end{aligned}
$$
이고, 행렬의 (1)에 의해 두 벡터가 같다.
:::

## 예시와 반례

:::example[위삼각행렬 하나]
$N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이면
$$
\begin{aligned}
&N\begin{pmatrix} \alpha & \overline{\beta} \\ \beta & \gamma \end{pmatrix}N^* \\
&\quad = \begin{pmatrix} \alpha + \beta + \overline{\beta} + \gamma & \overline{\beta} + \gamma \\ \beta + \gamma & \gamma \end{pmatrix}
\end{aligned}
$$
입니다. $\alpha = x_0 + x_1$, $\gamma = x_0 - x_1$, $\beta = x_3 + ix_2$를 넣고 되읽으면
$$
\Phi(N) = \frac{1}{2}\begin{pmatrix} 3 & -1 & 0 & 2 \\ 1 & 1 & 0 & 2 \\ 0 & 0 & 2 & 0 \\ 2 & -2 & 0 & 2 \end{pmatrix}
$$
입니다. 대각합은 $\frac{1}{2}(3 + 1 + 2 + 2) = 4 = |\operatorname{tr} N|^2$이고, 첫 열 $\frac{1}{2}(3, 1, 0, 2)$에서 $q$의 값은 $\frac{1}{4}(-9 + 1 + 4) = -1$입니다.
:::

:::example[대각행렬이 주는 부스트]
$N = \begin{pmatrix} 2 & 0 \\ 0 & \frac{1}{2} \end{pmatrix}$이면 $NH(x)N^*$의 대각성분은 $4(x_0 + x_1)$과 $\frac{1}{4}(x_0 - x_1)$이고 대각선 밖의 성분은 그대로입니다. 따라서 $x_2$, $x_3$은 변하지 않고, $x_0$과 $x_1$은 $\frac{17}{8}x_0 + \frac{15}{8}x_1$과 $\frac{15}{8}x_0 + \frac{17}{8}x_1$이 됩니다. $\cosh \chi = \frac{17}{8}$, $\sinh \chi = \frac{15}{8}$이면 $\exp(\chi) = 4$이므로, $N$의 대각성분 $2$는 $\exp(\chi/2)$입니다. 각도와 마찬가지로 신속도도 반으로 줄어 나타납니다.
:::

:::counterexample[행렬식의 절댓값이 1이라는 것만으로도 로런츠 변환은 나오지만 핵이 커진다]
$\det N$의 절댓값만 $1$이어도 $NH(x)N^*$는 행렬식을 지킵니다. 그러나 $N = iI_2$는 행렬식이 $-1$이고 $NMN^* = M$이므로 항등변환을 줍니다. 절댓값이 $1$인 복소수 $c$의 $cI_2$가 모두 그렇습니다. 행렬식을 $1$로 못 박아 두었기 때문에 (3)에서 둘만 남습니다.
:::

## 확인 질문

:::check[$\Phi(N)$이 대칭행렬이면 $N$은 에르미트인가?]
꼭 그렇지는 않습니다. (4)와 (3)에 의해 $\Phi(N)$이 대칭인 것은 정확히 $N^* = N$이거나 $N^* = -N$일 때입니다. $N = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}$은 $N^* = -N$이고, 이때 $\Phi(N) = \operatorname{diag}(1, 1, -1, -1)$은 첫째 축 둘레의 반 바퀴 회전이어서 대칭행렬입니다.
:::

:::check[$\operatorname{tr} \Phi(N)$은 음수일 수 있는가?]
없습니다. $|\operatorname{tr} N|^2$이기 때문입니다. $0$은 됩니다. $N = \begin{pmatrix} i & 0 \\ 0 & -i \end{pmatrix}$이면 $\operatorname{tr} N = 0$이고 $1 + 1 - 1 - 1 = 0$입니다.
:::
