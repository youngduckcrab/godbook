---
title: 수소 원자의 에너지 준위
title_en: The Energy Levels of the Hydrogen Atom
aliases: [수소 원자, 쿨롱 퍼텐셜, 주양자수, 보어 반지름, hydrogen atom, Coulomb potential, principal quantum number, Bohr radius]
kind: theorem
field: partial-differential-equations
msc: ["81V45", "81Q05", "35J10", "35P10", "33C45"]
level: grad
summary: 쿨롱 퍼텐셜에 묶인 전자의 에너지가 자연수의 제곱에 반비례한다는 것을, 고유함수를 라게르 다항식과 구면조화함수로 적고 그 밖의 고윳값과 고유벡터가 없다는 것까지 증명한다. 가장 낮은 에너지, 중복도, 평균 거리를 구하고, 고유벡터만으로는 모든 상태를 만들 수 없다는 것을 보인다.
requires: [hardy-and-coulomb-inequalities, central-potentials-and-the-radial-equation, laguerre-polynomials, completeness-of-laguerre-and-hermite-polynomials, explicit-spherical-harmonics, change-of-variables-in-l2, product-and-change-of-variables-in-h1, orthonormal-basis-of-a-hilbert-space]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "6. The hydrogen atom (pp.111–128), 식 (20)–(33) (pp.115–117), (55)–(64) (pp.124–126), 1장의 비리얼 정리 (pp.15–16)"
    checked: original
    note: "출처는 상수를 둔 채로 구면좌표에서 변수를 나누어 세 상미분방정식을 얻고, 에너지의 식 (55)와 라게르 다항식으로 적은 고유함수 (61), (64)를 적는다. 1장의 비리얼 정리는 교환자의 평균으로 얻은 것이고, 퍼텐셜이 거리의 −1 제곱에 비례하면 (4)의 등식이 된다."
  - ref: komech-lectures-on-quantum-mechanics
    loc: "Section 8, Theorem 8.1 (p.63), Section 8.3 (pp.66–67)"
    checked: original
    note: "정리 8.1 은 에너지가 −2πħR/n² 뿐이라는 것이다. 출처는 반지름 방정식을 거듭제곱급수로 풀어 급수가 끊어지는 조건에서 에너지를 얻는다. 이 항목의 (3)은 급수를 쓰지 않고 라게르 다항식의 완비성으로 증명한다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 3, hydrogen atom (pp.25–26)"
    checked: original
    note: "출처의 방정식은 −Δu − (2/|x|)u = Eu 여서 에너지가 −1/n² 이다. 중복도 n² 과 고유함수 e^{−r/n}L(r)Y 의 꼴을 증명 없이 적고, p.26 에서 연속 스펙트럼을 언급한다. p.25 에 적힌 n = 2 의 고유함수 e^{−r/2}(1 − r/2)는 예시 '$N = 2$인 상태 넷'의 첫째 함수와 같은 꼴이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[47.3] (pp.237–238), 식 (47.12), (47.13)"
    checked: original
    note: "수소 원자의 에너지와 중복도를 적는다. 이 항목의 (2), (3)의 결과에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$, $r = \lVert x \rVert$이고 $Z > 0$이다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^3; \mathbb{C})$, $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}^3; \mathbb{C})$이다. 퍼텐셜은 $V(r) = -\frac Zr$이고, 고윳값과 고유공간, $T_{l,m}$의 뜻은 [[central-potentials-and-the-radial-equation|중심력 퍼텐셜과 반지름 방정식]]의 것이다. $\widehat{\mathsf{Y}}_{l,m}$은 [[explicit-spherical-harmonics|구면조화함수의 명시적 기저]], $\operatorname{Lag}^{(\alpha)}_j$는 [[laguerre-polynomials|라게르 다항식]]의 것이다. $u \in \mathbf{H}^1$에 대하여
$$
\begin{aligned}
q(u) &= \tfrac12\lVert \mathsf{D}u \rVert^2 - Z\langle r^{-1}u, u \rangle
\end{aligned}
$$
로 둔다. $r^{-1}u$는 [[hardy-and-coulomb-inequalities|하디 부등식]]에 의해 $\mathbf{L}^2$에 있다. 정수 $N \ge 1$, $0 \le l < N$, $-l \le m \le l$에 대하여
$$
\begin{aligned}
&w_{N,l,m}(x) = r^le^{-Zr/N} \\
&\quad \cdot \operatorname{Lag}^{(2l+1)}_{N-l-1}\Bigl(\frac{2Zr}{N}\Bigr)\widehat{\mathsf{Y}}_{l,m}\Bigl(\frac xr\Bigr)
\end{aligned}
$$
라 하고, 이것이 주는 원소도 $w_{N,l,m}$으로 쓴다. $N$을 **주양자수**(principal quantum number)라 한다.

다음이 성립한다.

1. (**가장 낮은 에너지**) 모든 $u \in \mathbf{H}^1$에서 $q(u) \ge -\frac{Z^2}{2}\lVert u \rVert^2$이고, 등호는 정확히 $u$가 $e^{-Zr}$의 상수배가 주는 원소일 때 성립한다.
2. (**고유함수**) $w_{N,l,m} \in \mathbf{H}^1$은 고윳값
   $$
   E_N = -\frac{Z^2}{2N^2}
   $$
   의 고유벡터이다. 이들은 서로 직교하고
   $$
   \begin{aligned}
   &\lVert w_{N,l,m} \rVert^2 \\
   &\ = 4\pi\Bigl(\frac{N}{2Z}\Bigr)^{2l+3}\frac{2N\,(N + l)!}{(N - l - 1)!}
   \end{aligned}
   $$
   이다.
3. (**이것이 모두이다**) 고윳값은 $E_1, E_2, E_3, \dots$뿐이다. $E_N$의 고유공간은 $0 \le l < N$, $-l \le m \le l$인 $w_{N,l,m}$들을 기저로 갖고, 그 차원은 $N^2$이다.
4. (**비리얼 등식**) $E$가 실수이고 $u$가 $E$의 고유공간에 들면
   $$
   \begin{aligned}
   \tfrac12\lVert \mathsf{D}u \rVert^2 &= -E\lVert u \rVert^2, \\
   -Z\langle r^{-1}u, u \rangle &= 2E\lVert u \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $E \ge 0$인 고윳값은 없다.
5. (**바닥 상태의 크기**) 바닥 상태 $(Z^3/\pi)^{1/2}e^{-Zr}$에서 거리 $r$의 확률밀도는 $4Z^3r^2e^{-2Zr}$이다. 이것은 $r = \frac1Z$에서 가장 크고, 거리의 평균은 $\frac{3}{2Z}$이다.
6. (**고유벡터로는 모자란다**) 모든 $w_{N,l,m}$이 생성하는 부분공간은 $\mathbf{L}^2$에서 조밀하지 않다.
:::

:::english
In $\mathbb{R}^3$ let $Z > 0$, $V = -\frac Zr$, $q(u) = \frac12\lVert \mathsf{D}u \rVert^2 - Z\langle r^{-1}u, u \rangle$ on $\mathbf{H}^1$, and for $0 \le l < N$, $|m| \le l$ let $w_{N,l,m} = r^le^{-Zr/N}\operatorname{Lag}^{(2l+1)}_{N-l-1}(2Zr/N)\widehat{\mathsf{Y}}_{l,m}(x/r)$.

1. (**Lowest energy**) $q(u) \ge -\frac{Z^2}{2}\lVert u \rVert^2$, with equality exactly for multiples of $e^{-Zr}$.
2. (**Eigenfunctions**) $w_{N,l,m}$ is an eigenvector for $E_N = -\frac{Z^2}{2N^2}$; they are mutually orthogonal with $\lVert w_{N,l,m} \rVert^2 = 4\pi\bigl(\frac{N}{2Z}\bigr)^{2l+3}\frac{2N(N+l)!}{(N-l-1)!}$.
3. (**There are no others**) The eigenvalues are exactly $E_1, E_2, \dots$, and the eigenspace of $E_N$ has the basis $w_{N,l,m}$ and dimension $N^2$.
4. (**Virial identity**) For $u$ in the eigenspace of $E$, $\frac12\lVert \mathsf{D}u \rVert^2 = -E\lVert u \rVert^2$ and $-Z\langle r^{-1}u, u \rangle = 2E\lVert u \rVert^2$. Hence no eigenvalue is $\ge 0$.
5. (**Size of the ground state**) In the ground state the distance has density $4Z^3r^2e^{-2Zr}$, with maximum at $r = \frac1Z$ and mean $\frac{3}{2Z}$.
6. (**The eigenvectors are not enough**) The span of all $w_{N,l,m}$ is not dense in $\mathbf{L}^2$.
:::

## 직관

수소 기체를 높은 전압으로 빛나게 하면 정해진 색의 빛만 나옵니다. 빛 알갱이 하나의 에너지는 두 준위의 차이이므로, 색이 띄엄띄엄하다는 것은 준위가 띄엄띄엄하다는 뜻입니다. 관측된 색은 $\frac{1}{N^2}$의 차이에 꼭 맞습니다. 이 항목의 정리는 그 규칙을 방정식에서 이끌어 냅니다.

같은 간격으로 늘어선 조화진동자의 준위와 달리, 수소의 준위는 위로 갈수록 촘촘해지며 $0$에 모입니다. 멀리서 쿨롱 퍼텐셜이 아주 느리게 약해지므로 얼마든지 넓게 퍼진 상태도 묶일 수 있기 때문입니다. 에너지가 $0$을 넘으면 전자는 원자를 떠납니다. 그런 상태는 고유벡터의 합으로 적을 수 없습니다. (6)이 그것을 말합니다.

중복도 $N^2$은 회전 대칭만으로 설명되는 것보다 큽니다. 회전 대칭은 $l$마다 $2l + 1$개의 상태를 묶어 줄 뿐인데, 쿨롱 퍼텐셜에서는 $l$이 다른 상태들까지 같은 에너지를 갖습니다. 퍼텐셜을 조금만 바꾸어도 이 우연한 겹침은 대개 깨집니다.

:::figure{name="hydrogen-atom-energy-levels" alt="위 그림은 N이 2, l이 0인 상태에서 거리 r의 확률밀도이다. 원점 가까이에 작은 봉우리가 있고 r이 2인 곳에서 0이 된 뒤 큰 봉우리가 있다. 아래 그림은 에너지의 축으로, 준위가 에너지가 커질수록 촘촘해지며 0에 모인다."}
$Z = 1$이고 상태가 $w_{N,l,m}$일 때 거리 $r$의 확률밀도입니다. $m$에는 상관없습니다. $N$을 키우면 준위가 $0$에 다가가고 전자가 훨씬 먼 곳까지 퍼집니다(가로 눈금이 $N$에 따라 달라집니다). 같은 $N$에서 $l$을 바꾸면 밀도의 모양은 달라지지만 에너지는 그대로입니다. 거리의 평균은 수치로 계산한 값입니다.
:::

## 증명

:::idea
(1)과 (4)는 미분방정식을 풀지 않고 얻는다. (3)의 요령은 $E$를 고정하고 핵의 전하를 바꾸는 것이다. 감쇠율이 모두 $c = \sqrt{-2E}$로 같은 함수들은 서로 다른 전하의 고유벡터이고, 이것들이 라게르 다항식을 통하여 완비이다. 고유벡터 $u$를 이 함수들과 짝지으면 하나만 빼고 모두 $0$이 된다.
:::

:::hint
$v = r^{l+1}e^{-cr}\operatorname{Lag}^{(2l+1)}_j(2cr)$은 퍼텐셜이 $-\frac{c(j + l + 1)}{r}$이고 에너지가 $-\frac{c^2}{2}$인 반지름 방정식의 해이다.
:::

:::hint
(4)에서는 $u(\lambda x)$가 만족하는 등식과 $u$의 등식을 서로 짝지어 빼고, $\lambda - 1$로 나누어 $\lambda \to 1$로 보낸다.
:::

:::proof
**1의 증명.** [[hardy-and-coulomb-inequalities|하디 부등식과 쿨롱 부등식]]의 (2)에서 $b = Z$로 놓으면
$$
\begin{aligned}
&q(u) + \frac{Z^2}{2}\lVert u \rVert^2 \\
&\quad = \frac12\sum_{j=1}^{3}\Bigl\lVert \mathsf{D}_ju + Z\frac{x_j}{r}u \Bigr\rVert^2 \ge 0
\end{aligned}
$$
이다. 등호의 조건은 같은 항목의 (4)의 (ii)이다.

**같은 감쇠율을 가진 함수.** $c > 0$, $l \ge 0$, $j \ge 0$에 대하여
$$
\psi_j(r) = r^{l+1}e^{-cr}\operatorname{Lag}^{(2l+1)}_j(2cr)
$$
라 하자($l$과 $c$는 줄여 쓴다). $y = \operatorname{Lag}^{(2l+1)}_j$, $s = 2cr$라 하면
$$
\begin{aligned}
&\psi_j'' - \frac{l(l + 1)}{r^2}\psi_j - c^2\psi_j \\
&= r^{l}e^{-cr}\cdot 2c \\
&\ \cdot \bigl(sy'' + (2l + 2 - s)y' - (l + 1)y\bigr)
\end{aligned}
$$
이고, [[laguerre-polynomials|라게르 다항식]]의 (3)에 의해 괄호 안은 $-(j + l + 1)y$이다. 따라서
$$
\begin{aligned}
&-\tfrac12\psi_j'' + \frac{l(l + 1)}{2r^2}\psi_j \\
&\quad - \frac{c(j + l + 1)}{r}\psi_j = -\frac{c^2}{2}\psi_j
\end{aligned}
$$
이다. $r^{-l-1}\psi_j$는 $0$에서 수렴하고 $\psi_j$, $\psi_j'$은 멀리서 지수함수의 빠르기로 작아지므로, [[central-potentials-and-the-radial-equation|중심력 퍼텐셜과 반지름 방정식]]의 (4)에 의해 $T_{l,m}J_+\psi_j$는 퍼텐셜이 $-\frac{c(j + l + 1)}{r}$일 때 $-\frac{c^2}{2}$의 고유벡터이다.

**2의 증명.** $c = \frac ZN$, $j = N - l - 1$로 놓으면 $w_{N,l,m} = (4\pi)^{1/2}T_{l,m}J_+\psi_j$는 $E_N$의 고유벡터이다. $(l, m)$이 다르면 상이 직교하고, $(l, m)$이 같고 $N$이 다르면 고윳값이 다르므로 직교한다. 실제로 $u$, $u'$이 서로 다른 고윳값 $E$, $E'$의 고유벡터이면 형식의 대칭성에서 $(E - E')\langle u, u' \rangle = 0$이다.

노름은 $4\pi\int_0^\infty\psi_j^2$이다. $s = 2cr$로 바꾸면
$$
\begin{aligned}
&\int_0^\infty\psi_j^2\,dr = (2c)^{-2l-3} \\
&\quad \cdot \int_0^\infty s^{2l+2}e^{-s}\operatorname{Lag}^{(2l+1)}_j(s)^2\,ds
\end{aligned}
$$
이다. 라게르 다항식의 (7)에서 $s\operatorname{Lag}_j$는 $(2j + 2l + 2)\operatorname{Lag}_j$에 차수가 다른 두 라게르 다항식의 배수를 더한 것이므로, (6)의 직교와 노름에 의해 마지막 적분은 $2(j + l + 1)\frac{(j + 2l + 1)!}{j!}$이다. $j + l + 1 = N$을 넣는다.

**4의 증명.** $a(u, z) = \frac12\sum_j\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle$로 쓰자. $\lambda > 0$이고 $u_\lambda(x) = u(\lambda x)$라 하자. $u$의 등식에서 $z$에 $z(x/\lambda)$를 넣고 변수를 바꾸면([[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)) 모든 $z \in \mathbf{H}^1$에서
$$
\begin{aligned}
&a(u_\lambda, z) - \lambda Z\langle r^{-1}u_\lambda, z \rangle \\
&\quad = \lambda^2E\langle u_\lambda, z \rangle
\end{aligned}
$$
이다. $z = u$로 놓는다. 한편 $u$의 등식에서 $z = u_\lambda$로 놓고 켤레를 취하면 $a(u_\lambda, u) - Z\langle r^{-1}u_\lambda, u \rangle = E\langle u_\lambda, u \rangle$이다. 빼고 $\lambda - 1 \ne 0$으로 나누면
$$
\begin{aligned}
&-Z\langle u_\lambda, r^{-1}u \rangle = (\lambda + 1)E\langle u_\lambda, u \rangle
\end{aligned}
$$
이다. $\lambda \to 1$일 때 $u_\lambda \to u$이므로([[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (4)) 둘째 식을 얻는다. $u$의 등식에서 $z = u$로 놓으면 $\frac12\lVert \mathsf{D}u \rVert^2 = E\lVert u \rVert^2 + Z\langle r^{-1}u, u \rangle = -E\lVert u \rVert^2$이다. $u \ne 0$이면 $\langle r^{-1}u, u \rangle = \lVert r^{-1/2}u \rVert^2 > 0$이므로 $E < 0$이다.

**3의 증명.** $E$가 고윳값이고 $u \ne 0$이 그 고유벡터라 하자. (4)에 의해 $E = -\frac{c^2}{2}$인 $c > 0$이 있다. $l$, $m$을 고정하고 $T_{l,m}^*u = J_+v$라 하자. 위의 $\psi_j$를 이 $c$로 만들고 $z_j = T_{l,m}J_+\psi_j$라 하면
$$
\begin{aligned}
&a(z_j, u) - c(j + l + 1)\langle r^{-1}z_j, u \rangle \\
&\quad = -\frac{c^2}{2}\langle z_j, u \rangle, \\
&a(z_j, u) - Z\langle r^{-1}z_j, u \rangle \\
&\quad = -\frac{c^2}{2}\langle z_j, u \rangle
\end{aligned}
$$
이다. 둘째 식은 $u$의 등식의 켤레이다. 빼면 모든 $j \ge 0$에서
$$
\bigl(c(j + l + 1) - Z\bigr)\int_0^\infty\frac{\psi_j\overline{v}}{r}\,dr = 0
$$
이다. 이제 $s = 2cr$이고
$$
F(s) = e^{cr}r^{-l-1}v(r)
$$
이라 하자. 중심력 퍼텐셜과 반지름 방정식의 (3)에 의해 $F$는 $[0, \infty)$에서 연속이고($0$에서의 값은 극한으로 정한다), 상수배를 빼면 위의 적분은 $\int_0^\infty\operatorname{Lag}^{(2l+1)}_j\overline{F}\,w$이다. $w(s) = s^{2l+1}e^{-s}$이다. 또 $\int_0^\infty|F|^2w$는 $\int_0^\infty\frac{|v|^2}{r}dr$의 상수배이고, 이것은 $\lVert r^{-1/2}u \rVert^2$ 이하이므로 유한하다. 곧 $F$의 실수부와 허수부는 $\alpha = 2l + 1$인 가중 내적의 공간에 든다.

- $\frac Zc$가 $l + 1$ 이상인 정수가 아니면 모든 $j$에서 적분이 $0$이므로, [[completeness-of-laguerre-and-hermite-polynomials|라게르 다항식의 완비성]]의 (5)에 의해 $F = 0$이고 $v = 0$이다.
- $\frac Zc = N$이 $l + 1$ 이상인 정수이면 $j = N - l - 1$인 적분만 $0$이 아닐 수 있다. $F$에서 $\operatorname{Lag}^{(2l+1)}_{N-l-1}$의 알맞은 상수배를 빼면 모든 $j$에서 적분이 $0$이므로, $F$는 그 상수배이고 $v$는 $\psi_{N-l-1}$의 상수배이다.

$u \ne 0$이므로 중심력 퍼텐셜의 (1)의 (ii)에 의해 $v \ne 0$인 $(l, m)$이 있다. 따라서 $\frac Zc$는 자연수 $N$이고 $E = -\frac{Z^2}{2N^2}$이다. $0$이 아닌 성분은 $l < N$인 것뿐이고 각각 $w_{N,l,m}$의 상수배이므로 $u$는 이들의 일차결합이다. 개수는 $\sum_{l=0}^{N-1}(2l + 1) = N^2$이다.

**5의 증명.** $\int e^{-2Zr} = 4\pi\int_0^\infty r^2e^{-2Zr}dr = \frac{\pi}{Z^3}$이다. 밀도의 도함수의 부호는 $1 - Zr$의 부호이고, 평균은 $4Z^3\int_0^\infty r^3e^{-2Zr}dr = 4Z^3\frac{6}{(2Z)^4} = \frac{3}{2Z}$이다.

**6의 증명.** 조밀하다고 하자. 그러면 $w_{N,l,m}$을 노름으로 나눈 것들은 $\mathbf{L}^2$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이다. 이것을 $\epsilon_1, \epsilon_2, \dots$로, 그 고윳값을 $\lambda_k$로 쓰자. $\varphi \in C_c^\infty(\mathbb{R}^3)$가 주는 원소를 $u$라 하고 $h = -\frac12\operatorname{lap}u - Zr^{-1}u \in \mathbf{L}^2$라 하면, 부분적분과 고유벡터의 등식에 의해
$$
\begin{aligned}
\langle h, \epsilon_k \rangle &= a(u, \epsilon_k) - Z\langle r^{-1}u, \epsilon_k \rangle \\
&= \lambda_k\langle u, \epsilon_k \rangle
\end{aligned}
$$
이다. 파스발 등식에 의해 $q(u) = \langle h, u \rangle = \sum_k\lambda_k|\langle u, \epsilon_k \rangle|^2 \le 0$이다. 그러나 $\varphi \ne 0$을 $\varphi(\lambda x)$로 바꾸어 노름이 같게 상수를 곱하면 $q$의 값은 $\frac{\lambda^2}{2}\lVert \mathsf{D}u \rVert^2 - \lambda Z\langle r^{-1}u, u \rangle$가 되고, $\lambda$가 크면 양수이다. 모순이다.
:::

:::remark[무엇을 증명했고 무엇을 증명하지 않았습니까?]
묶인 상태의 에너지와 상태는 (3)에서 남김없이 구했습니다. 그러나 (6)이 말하듯이 일반의 상태를 이것만으로 펼칠 수는 없습니다. 나머지는 원자에서 풀려난 전자의 상태이고, 그것까지 넣은 전개 공식은 이 항목에서 증명하지 않습니다. 따라서 (3)에서 얻은 고유벡터의 급수로 시간에 따르는 해를 적을 수 있는 것은, 처음 상태가 고유벡터들이 생성하는 부분공간의 폐포에 들 때뿐입니다.
:::

## 예시와 반례

:::example[빛의 색]
길이와 에너지의 단위를 원자 단위로 잡으면 에너지 $1$은 약 $27.211$ eV이고 $Z = 1$일 때 $E_1$은 약 $-13.606$ eV입니다. $N = 3$에서 $N = 2$로 떨어질 때 나오는 에너지는
$$
13.606\Bigl(\frac14 - \frac19\Bigr) \approx 1.890\ \text{eV}
$$
이고, 파장으로는 약 $656$ nm인 붉은빛입니다. 핵이 무한히 무겁다고 보고 전자의 스핀과 상대론의 효과를 뺀 모형의 값입니다.
:::

:::example[$N = 2$인 상태 넷]
상수배를 빼면
$$
\begin{aligned}
w_{2,0,0} &: \ (2 - Zr)e^{-Zr/2}, \\
w_{2,1,m} &: \ x_ie^{-Zr/2}\quad(i = 1, 2, 3)
\end{aligned}
$$
입니다. 앞의 것은 $r = \frac2Z$인 구면에서 $0$이 되고, 뒤의 셋은 원점을 지나는 평면에서 $0$이 됩니다. 모양이 이렇게 다른데도 에너지는 모두 $-\frac{Z^2}{8}$입니다.
:::

:::counterexample[밀어내는 퍼텐셜에는 묶인 상태가 없습니다]
(4)의 두 등식을 증명할 때에는 $Z$의 부호를 쓰지 않았습니다. $Z < 0$이고 $u \ne 0$이 고유벡터이면 둘째 식에서 $2E\lVert u \rVert^2 = -Z\langle r^{-1}u, u \rangle > 0$이고, 첫째 식에서 $-E\lVert u \rVert^2 = \frac12\lVert \mathsf{D}u \rVert^2 \ge 0$입니다. 둘은 함께 성립할 수 없으므로 고윳값이 하나도 없습니다.
:::

:::counterexample[원점에서 $0$이 아닌 $v$]
$Z = 1$이고 $l = 0$일 때 반지름 방정식은 모든 $E < 0$에서 멀리서 작아지는 해를 갖습니다. $E$가 $E_N$이 아니면 그 해는 $v(0) \ne 0$이고, $\frac{v(r)}{r}$는 $\mathbf{H}^1$에 들지 않습니다. 에너지를 띄엄띄엄하게 만드는 것은 멀리서의 조건과 원점에서의 조건이 함께 성립해야 한다는 것입니다.
:::

## 확인 질문

:::check[헬륨 이온 He⁺의 바닥 상태는 수소와 어떻게 다릅니까?]
$Z = 2$이므로 에너지는 네 배인 $-2$, 곧 약 $-54.4$ eV이고, 크기는 절반입니다. 거리의 평균이 $\frac{3}{2Z} = \frac34$입니다.
:::

:::check[가장 잘 발견되는 거리가 $\frac1Z$인데 파동함수는 왜 원점에서 가장 큽니까?]
파동함수의 제곱은 부피마다의 확률이고, 거리의 확률밀도는 여기에 구면의 넓이 $4\pi r^2$을 곱한 것입니다. 원점 가까이에는 부피가 거의 없으므로 거리의 확률밀도는 $0$에서 시작합니다.
:::
