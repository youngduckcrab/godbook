---
title: 처음 모양이 되살아나는 때
title_en: Quantum Revivals
aliases: [양자 부활, 부분 부활, 탈봇 효과, 되살아나는 시각, quantum revival, fractional revival, Talbot effect]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "81Q05", "11L05"]
level: grad
summary: "원이나 구간에 갇힌 자유 입자는 정해진 시각마다 처음 상태로 정확히 되돌아온다. 그 시각의 유리수배에서는 처음 모양을 옮긴 복사본 유한 개의 합이 되고, 복사본의 크기를 가우스 합으로 구한다. 변이 둘인 상자가 되살아나는지는 변의 제곱의 비가 유리수인지로 정해진다."
requires: [particle-on-a-circle, particle-in-a-box, unitary-groups-and-their-generators, roots-of-unity, fourier-coefficients, orthonormal-basis-of-a-hilbert-space, schrodinger-equation-by-eigenfunctions, change-of-variables-in-l2]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[45.1] 식 (45.3)–(45.5) (pp.219–220); [39.1] 식 (39.1)–(39.5) (p.188)"
    checked: original
    note: "출처에서 가져온 것은 고리와 상자의 에너지가 정수의 제곱에 비례한다는 것뿐이다. 그것에서 되살아나는 시각과 복사본의 공식을 끌어내는 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
(1)과 (2)에서 $H = \mathbf{L}^2((0, 2\pi); \mathbb{C})$이고 $U(t)$는 [[particle-on-a-circle|원 위의 입자]]의 $\theta = 0$인 군이다. $v_k$는 $x$에서의 값이 $\frac{1}{\sqrt{2\pi}}e^{ikx}$인 함수가 주는 $H$의 원소이다. $a \in \mathbb{R}$마다
$$
\tau_au = \sum_{k \in \mathbb{Z}}e^{-ika}\langle u, v_k \rangle v_k
$$
로 둔다. $\tau_a$는 유니터리 사상이고 원을 $a$만큼 돌리는 것이다. 곧 $f$가 [[fourier-coefficients|적분가능한 2π-주기함수]]이면 $\tau_aJf$는 $x$에서의 값이 $f(x - a)$인 함수가 준다. 다음이 성립한다.

1. (**원의 되살아남**) 모든 $t$에서 $U(t + 4\pi) = U(t)$이고 $U(2\pi) = \tau_\pi$이다. $U(t)$가 항등사상인 것은 정확히 $\frac{t}{4\pi}$가 정수일 때이다.

2. (**복사본의 합**) $q$가 자연수, $p$가 정수라 하고 $j = 0, \dots, q - 1$에 대하여
   $$
   c_j = \frac1q\sum_{k=0}^{q-1}\exp\Bigl(\frac{2\pi i(jk - pk^2)}{q}\Bigr)
   $$
   으로 둔다.
   - (i) 모든 $u \in H$에서
     $$
     U\Bigl(\frac{4\pi p}{q}\Bigr)u = \sum_{j=0}^{q-1}c_j\,\tau_{2\pi j/q}u
     $$
     이다.
   - (ii) $\gcd(p, q) = 1$이라 하자. $q$가 홀수이면 모든 $j$에서 $|c_j|^2 = \frac1q$이다. $q$가 $4$의 배수이면 $|c_j|^2$은 $j$가 짝수일 때 $\frac2q$, 홀수일 때 $0$이다. $q$를 $4$로 나눈 나머지가 $2$이면 $|c_j|^2$은 $j$가 홀수일 때 $\frac2q$, 짝수일 때 $0$이다.

3. (**구간의 되살아남**) $\ell > 0$이고 $U$가 구간 $(0, \ell)$에 대한 [[particle-in-a-box|상자 안의 입자]]의 군이며 $T = \dfrac{4\ell^2}{\pi}$이라 하자. $Ru$는 $u$를 구간의 가운데에 대하여 뒤집은 것이다. 곧 $RJf$는 $x$에서의 값이 $f(\ell - x)$인 함수가 준다.
   - (i) $U(t)$가 항등사상인 것은 정확히 $\frac tT$가 정수일 때이다. 절댓값이 $1$인 어떤 복소수 $\gamma$에 대하여 $U(t)u = \gamma u$가 모든 $u$에서 성립하는 것도 그때뿐이다.
   - (ii) $U\bigl(\frac T2\bigr)u = -Ru$이다.
   - (iii) $U\bigl(\frac T4\bigr)u = \dfrac{e^{-i\pi/4}}{\sqrt2}(u - iRu)$이다.

4. (**변이 둘인 상자**) $U$가 $(0, \ell_1) \times (0, \ell_2)$에 대한 상자 안의 입자의 군이라 하자. $T \ne 0$과 $|\gamma| = 1$인 복소수 $\gamma$가 있어 모든 $u$에서 $U(T)u = \gamma u$인 것은 정확히 $\dfrac{\ell_1^2}{\ell_2^2}$이 유리수일 때이다. 그때 $U(T')$이 항등사상인 $T' \ne 0$도 있다.
:::

:::english
In (1) and (2) let $H = \mathbf{L}^2((0, 2\pi); \mathbb{C})$, let $U(t)$ be the group of the particle on a circle with $\theta = 0$, and let $v_k$ be the element of $H$ given by $\frac{1}{\sqrt{2\pi}}e^{ikx}$. For $a \in \mathbb{R}$ put $\tau_au = \sum_ke^{-ika}\langle u, v_k \rangle v_k$. This is unitary and is the rotation by $a$: if $f$ is an integrable $2\pi$-periodic function, $\tau_aJf$ is given by the function with value $f(x - a)$ at $x$.

1. (**Revival on the circle**) $U(t + 4\pi) = U(t)$ for all $t$, and $U(2\pi) = \tau_\pi$. The map $U(t)$ is the identity exactly when $\frac{t}{4\pi}$ is an integer.

2. (**Sum of copies**) Let $q$ be a natural number, $p$ an integer and $c_j = \frac1q\sum_{k=0}^{q-1}\exp\bigl(\frac{2\pi i(jk - pk^2)}{q}\bigr)$ for $j = 0, \dots, q - 1$.
   - (i) $U\bigl(\frac{4\pi p}{q}\bigr)u = \sum_{j=0}^{q-1}c_j\,\tau_{2\pi j/q}u$ for all $u \in H$.
   - (ii) Let $\gcd(p, q) = 1$. If $q$ is odd, $|c_j|^2 = \frac1q$ for all $j$. If $q$ is a multiple of $4$, $|c_j|^2$ is $\frac2q$ for even $j$ and $0$ for odd $j$. If $q$ leaves the remainder $2$ on division by $4$, $|c_j|^2$ is $\frac2q$ for odd $j$ and $0$ for even $j$.

3. (**Revival on an interval**) Let $U$ be the group of the particle in the box $(0, \ell)$ and $T = \frac{4\ell^2}{\pi}$. Let $Ru$ be the reflection of $u$ in the midpoint: $RJf$ is given by the function with value $f(\ell - x)$ at $x$.
   - (i) $U(t)$ is the identity exactly when $\frac tT$ is an integer. Also only then is there a complex number $\gamma$ of absolute value $1$ with $U(t)u = \gamma u$ for all $u$.
   - (ii) $U\bigl(\frac T2\bigr)u = -Ru$.
   - (iii) $U\bigl(\frac T4\bigr)u = \frac{e^{-i\pi/4}}{\sqrt2}(u - iRu)$.

4. (**A box with two sides**) Let $U$ be the group of the particle in the box $(0, \ell_1) \times (0, \ell_2)$. There are $T \ne 0$ and $\gamma$ with $|\gamma| = 1$ such that $U(T)u = \gamma u$ for all $u$ exactly when $\frac{\ell_1^2}{\ell_2^2}$ is rational. In that case there is also $T' \ne 0$ for which $U(T')$ is the identity.
:::

## 직관

원 위의 입자에서 파수 $k$인 상태의 위상은 $k^2t/2$만큼 돕니다. 위상을 시계의 바늘이라 생각하면, $k$번째 바늘은 첫째 바늘보다 $k^2$배 빠릅니다. 배수가 모두 정수이므로 첫째 바늘이 한 바퀴를 마치는 시각 $4\pi$에는 모든 바늘이 처음 자리에 있습니다. 퍼져서 알아볼 수 없게 되었던 모양이 그때 정확히 되돌아옵니다.

그 시각의 $\frac pq$배에서는 바늘의 위치가 $k$를 $q$로 나눈 나머지만으로 정해집니다. 나머지만 보는 일은 원을 $\frac{2\pi}{q}$씩 돌린 것들을 섞어서 할 수 있습니다. 그래서 처음 모양의 복사본 $q$개가 저마다 다른 위상을 달고 겹칩니다. $q$가 짝수이면 절반은 지워지고 나머지의 몫이 두 배가 됩니다.

빛을 가는 줄무늬판에 비추면 어떤 거리마다 줄무늬가 다시 나타나고 그 사이에는 더 촘촘한 줄무늬가 나타납니다. 탈봇 효과라 부르는 이 현상도, 축을 따라 나아가는 빛의 근사식에서 거리를 시간으로 읽으면 같은 계산입니다.

되살아나는 까닭은 에너지의 비가 유리수라는 산수입니다. (4)처럼 두 변의 제곱의 비가 무리수이면 정확히 되돌아오는 일은 없고, [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 (5)처럼 얼마든지 가까이 돌아올 뿐입니다.

:::figure{name="quantum-revivals" alt="위 그림은 0과 2π 사이의 확률밀도이다. 높이 1인 처음의 계단 하나가 시각 4π의 3분의 1에는 높이 3분의 1인 같은 폭의 계단 셋으로 나뉘어 있다. 아래 그림은 세 복사본의 몫을 나타낸 높이 3분의 1인 막대 셋이다."}
처음 상태는 $0$부터 정한 폭까지 $1$이고 나머지에서 $0$인 계단이고, 시각은 $t = \frac{4\pi p}{q}$입니다. (2)의 (i)의 합을 계산했습니다. $q$를 바꾸면 복사본의 수와 몫 $|c_j|^2$이 (2)의 (ii)대로 바뀝니다. 아래 막대의 $j$는 $\frac pq$를 기약분수로 고친 분모로 셉니다. 폭을 $4$로 하면 예시의 계단이고, 복사본이 겹치는 곳에서는 위상에 따라 더해지거나 지워집니다.
:::

## 증명

:::idea
모든 등식은 기저의 원소에서 확인하면 된다. (2)의 (i)은 나머지에 대한 유한 푸리에 변환이고, (ii)는 가우스 합의 절댓값의 제곱을 두 겹의 합으로 펼쳐 계산한다.
:::

:::hint
(2)의 (ii)에서 $k = l + r$로 두면 $l$에 대한 합은 $q \mid 2pr$일 때만 남는다.
:::

:::proof
$U(t)$, $\tau_a$, $R$은 모두 유계 선형사상이므로, 이들 사이의 등식은 정규직교 기저의 원소에서 확인하면 된다.

$\tau$는 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iii)에서 $\lambda(v_k) = k$인 유니터리 군이다. $f$가 적분가능한 $2\pi$-주기함수이면, $x$에서의 값이 $f(x - a)$인 함수의 $k$번째 푸리에 계수는 변수를 $a$만큼 밀고 [[fourier-coefficients|푸리에 계수]]의 (1)을 쓰면 $e^{-ika}\hat f(k)$이다. 그래서 그 함수가 주는 원소는 $\tau_aJf$이다.

**1의 증명.** $k^2$은 정수이므로 $e^{-ik^2(t + 4\pi)/2} = e^{-ik^2t/2}$이다. $k^2$과 $k$는 홀짝이 같으므로 $e^{-ik^2\pi} = e^{-ik\pi}$이고 $U(2\pi)v_k = \tau_\pi v_k$이다. $U(t)$가 항등사상이면 $U(t)v_1 = v_1$에서 $e^{-it/2} = 1$이므로 $\frac{t}{4\pi}$가 정수이다.

**2의 증명.** (i) $k \in \mathbb{Z}$라 하자. 오른쪽에 $v_k$를 넣으면 $v_k$의 앞에 붙는 수는
$$
\begin{aligned}
&\sum_{j=0}^{q-1}c_je^{-2\pi ijk/q} \\
&\ = \sum_{l=0}^{q-1}e^{-2\pi ipl^2/q}\cdot\frac1q\sum_{j=0}^{q-1}e^{2\pi ij(l - k)/q}
\end{aligned}
$$
이다. [[roots-of-unity|1 의 n제곱근]]의 (1)과 (6)에 의해, $j$에 대한 합을 $q$로 나눈 것은 $q \mid l - k$이면 $1$이고 아니면 $0$이다(아닐 때에는 $z = e^{2\pi i(l - k)/q} \ne 1$이 $z^q = 1$을 만족하므로 등비수열의 합이 $0$이다). 남는 것은 $l$이 $k$를 $q$로 나눈 나머지일 때이고, 그때 $l^2$과 $k^2$은 $q$로 나눈 나머지가 같으므로 값은 $e^{-2\pi ipk^2/q}$이다. 이것은 $t = \frac{4\pi p}{q}$일 때의 $e^{-ik^2t/2}$이다.

(ii) $qc_j$는 $q$로 나눈 나머지 $k$마다 정해지는 수의 합이므로, 나머지를 한 번씩 도는 어떤 범위에서 더해도 된다. $k = l + r$로 두면
$$
\begin{aligned}
q^2|c_j|^2 &= \sum_{k, l}e^{2\pi i(j(k - l) - p(k^2 - l^2))/q} \\
&= \sum_{r=0}^{q-1}e^{2\pi i(jr - pr^2)/q} \\
&\qquad \cdot \sum_{l=0}^{q-1}e^{-4\pi iprl/q}
\end{aligned}
$$
이다. 안쪽의 합은 $q \mid 2pr$, 곧 $\gcd(p, q) = 1$이므로 $q \mid 2r$일 때 $q$이고 아니면 $0$이다.

$q$가 홀수이면 $r = 0$만 남아 $q^2|c_j|^2 = q$이다. $q$가 짝수이면 $r = 0$과 $r = \frac q2$가 남아
$$
q^2|c_j|^2 = q\bigl(1 + (-1)^je^{-i\pi pq/2}\bigr)
$$
이다. 이때 $p$는 홀수이므로 $\frac{pq}{2}$는 $q$가 $4$의 배수이면 짝수, 나머지가 $2$이면 홀수이다. 따라서 괄호 안은 앞의 경우 $1 + (-1)^j$, 뒤의 경우 $1 - (-1)^j$이다.

**3의 증명.** 상자 안의 입자의 (1)의 정상상태 $s_k$에서 $E_kT = \frac{k^2\pi^2}{2\ell^2}\cdot\frac{4\ell^2}{\pi} = 2\pi k^2$이므로 $U(rT)s_k = e^{-2\pi irk^2}s_k$이다($r \in \mathbb{R}$). $r$이 정수이면 항등사상이다. $U(rT)$가 $\gamma$를 곱하는 사상이면 $k = 1, 2, 3$에서 $e^{-2\pi irk^2} = \gamma$이므로 $(4 - 1)r$과 $(9 - 1)r$이 정수이고, $r = 3 \cdot 3r - 8r$도 정수이다. (i)이 나온다.

[[change-of-variables-in-l2|𝐋² 에서의 변수변환]]에 의해 $R$은 정해지고, $\sin\frac{k\pi(\ell - x)}{\ell} = -(-1)^k\sin\frac{k\pi x}{\ell}$이므로 $Rs_k = (-1)^{k+1}s_k$이다. $r = \frac12$이면 $e^{-i\pi k^2} = (-1)^k$이므로 $U(\frac T2)s_k = -Rs_k$이다. $r = \frac14$이면 $e^{-i\pi k^2/2}$은 $k$가 짝수일 때 $1$, 홀수일 때 $-i$이다. 한편 $\frac{e^{-i\pi/4}}{\sqrt2} = \frac{1 - i}{2}$이고 $s_k - iRs_k$는 $k$가 짝수일 때 $(1 + i)s_k$, 홀수일 때 $(1 - i)s_k$이므로 (iii)의 오른쪽은 차례로 $s_k$, $\frac{(1 - i)^2}{2}s_k = -is_k$이다.

**4의 증명.** $U(T)$는 $s_{(k_1, k_2)}$에 $\exp\bigl(-\frac{i\pi^2T}{2}\bigl(\frac{k_1^2}{\ell_1^2} + \frac{k_2^2}{\ell_2^2}\bigr)\bigr)$을 곱한다. 이 수가 모두 $\gamma$이면 $(1, 1)$과 $(2, 1)$을 견주어 $\frac{3\pi^2T}{2\ell_1^2}$이 $2\pi$의 정수배, $(1, 1)$과 $(1, 2)$를 견주어 $\frac{3\pi^2T}{2\ell_2^2}$도 $2\pi$의 정수배이다. $T \ne 0$이므로 두 정수는 $0$이 아니고, 그 비 $\frac{\ell_2^2}{\ell_1^2}$은 유리수이다. 거꾸로 $\frac{\ell_1^2}{\ell_2^2} = \frac ab$($a$, $b$는 자연수)이면 $T' = \frac{4b\ell_1^2}{\pi} = \frac{4a\ell_2^2}{\pi}$으로 둘 때
$$
\frac{\pi^2T'}{2}\Bigl(\frac{k_1^2}{\ell_1^2} + \frac{k_2^2}{\ell_2^2}\Bigr) = 2\pi(bk_1^2 + ak_2^2)
$$
이므로 $U(T')$은 항등사상이다.
:::

## 예시와 반례

:::example[세 조각으로 갈라진 계단]
$f$가 $[0, \frac{2\pi}{3})$에서 $1$, $[\frac{2\pi}{3}, 2\pi)$에서 $0$이고 $2\pi$-주기라 합시다. 시각 $\frac{4\pi}{3}$은 $p = 1$, $q = 3$인 경우이고 $c_0 = -\frac{i}{\sqrt3}$, $c_1 = c_2 = \frac{e^{i\pi/6}}{\sqrt3}$입니다. 세 복사본은 원을 셋으로 나눈 자리에 하나씩 놓여 겹치지 않습니다. 그래서 $|u|^2$은 거의 모든 자리에서 $\frac13$로 고릅니다.

처음에는 원의 삼분의 일에만 있던 입자가 이 시각에는 어디에나 똑같이 있습니다. 그런데도 시각 $4\pi$가 되면 처음 자리에 다시 모입니다. 모양에 관한 정보가 사라진 것이 아니라 복사본의 위상에 들어 있기 때문입니다.
:::

:::example[전자가 상자에서 되살아나는 시각]
폭이 $\ell$인 상자에서 $T = \frac{4\ell^2}{\pi}$은 단위를 되돌리면 $\frac{4m\ell^2}{\pi\hbar}$입니다. 전자이고 $\ell = 1$ nm이면 $1.1 \times 10^{-14}$초입니다.

왼쪽 끝 가까이에 모아 놓은 전자는 그 절반인 $5.5 \times 10^{-15}$초에 오른쪽 끝 가까이에 같은 모양으로 모입니다. 사분의 일인 시각에는 $\frac{1}{\sqrt2}$의 크기로 왼쪽과 오른쪽에 함께 있습니다. 어느 쪽에서 찾을 확률도 $\frac12$입니다.
:::

:::counterexample[제곱의 비가 무리수인 상자]
변이 $1$과 $2^{1/4}$인 직사각형에서는 변의 제곱의 비가 $\sqrt2$의 역수이므로, (4)에 의해 모든 상태가 한꺼번에 되살아나는 시각이 없습니다. 그러나 어떤 상태는 되살아납니다. $x_2$ 방향으로 바닥 상태인 $s_{(k, 1)}$들만 겹친 상태는 시각 $\frac4\pi$에 위상만 바뀐 채 돌아옵니다. (4)는 모든 $u$에 대한 말입니다.
:::

:::counterexample[노름으로 가까우면 자리마다 값도 가깝다고 생각할 수 있다]
시각이 $4\pi$에 가까우면 $U(t)u$는 $\mathbf{L}^2$의 노름으로 $u$에 가깝습니다. 그러나 자리마다 고르게 가까운 것은 아닙니다. $f$를 앞의 계단 함수라 하고, $q$가 $3$보다 크고 $3$의 배수가 아닌 홀수일 때 $t = 4\pi\bigl(1 - \frac1q\bigr)$의 해를 봅시다. 크기가 $\frac{1}{\sqrt q}$인 복사본 $q$개의 합이므로 계단이 점 $\frac{2\pi j}{q}$마다 하나씩 생기고, 한 번에 뛰는 크기는 $\frac{1}{\sqrt q}$입니다. 그런데 $f$는 $0$에서 $1$만큼 뜁니다. 그래서 $0$의 바로 옆 어딘가에서는 두 함수의 값이 $\frac12\bigl(1 - \frac{1}{\sqrt q}\bigr)$에 가까운 수만큼 또는 그보다 더 다릅니다. $q$를 키워도 이 차이는 사라지지 않습니다.
:::

## 확인 질문

:::check[시각 $\pi$에 원 위의 상태는 복사본 몇 개의 합인가?]
$\frac{4\pi p}{q} = \pi$에서 $p = 1$, $q = 4$입니다. $q$가 $4$의 배수이므로 $j = 0, 2$만 남고 크기의 제곱은 $\frac12$씩입니다. 처음 모양과 그것을 반 바퀴 돌린 것, 모두 둘입니다.
:::

:::check[(2)의 (ii)에서 $|c_j|^2$을 모두 더하면 언제나 $1$인가?]
그렇습니다. $q$가 홀수이면 $\frac1q$이 $q$개, 짝수이면 $\frac2q$가 $\frac q2$개입니다. 복사본들이 서로 겹치지 않는 처음 상태를 생각하면, 전체 확률이 $1$로 보존된다는 말과 같습니다.
:::
