---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[세제곱한 사인에서 출발한 입자]
$Q = (0, \pi)$이고 $V = 0$이며 경계에서 $0$이다. 처음 상태는 $f(x) = \sin^3x$의 상수배이고 노름이 $1$이다.

1. 에너지를 재면 어떤 값이 어떤 확률로 나오는가? 평균은 얼마인가?
2. 시각 $t$의 상태를 적고, $x = \frac\pi2$에서 확률밀도가 어떻게 변하는지 구하라.
3. 확률밀도가 되풀이되는 가장 짧은 주기를 구하고, 모든 상태가 되돌아오는 시간 $T = 4\pi$와 견주어라.
:::

:::solution
**1.** $\sin^3x = \frac34\sin x - \frac14\sin 3x$이다. [[particle-in-a-box|상자 안의 입자]]의 (1)에서 $\ell = \pi$이면 준위는 $\frac{k^2}{2}$이고 $\sin kx$의 노름은 $k$에 상관없이 같다. 계수의 비가 $3 : -1$이므로 확률은 $\frac12$이 $\frac{9}{10}$, $\frac92$가 $\frac{1}{10}$이다. 평균은
$$
\frac{9}{10}\cdot\frac12 + \frac{1}{10}\cdot\frac92 = \frac{9}{10}
$$
이다.

**2.** $\int_0^\pi\sin^6x\,dx = \frac{\pi}{2}(\frac{9}{16} + \frac{1}{16}) = \frac{5\pi}{16}$이므로 $c = (\frac{16}{5\pi})^{1/2}$이라 하면 상태는
$$
\begin{aligned}
&\frac c4\bigl(3\sin x\,e^{-it/2} \\
&\quad - \sin 3x\,e^{-9it/2}\bigr)
\end{aligned}
$$
가 준다. 확률밀도는
$$
\begin{aligned}
&\frac{1}{5\pi}\bigl(9\sin^2x + \sin^23x \\
&\quad - 6\sin x\sin 3x\cos 4t\bigr)
\end{aligned}
$$
이고, $x = \frac\pi2$에서는 $\sin 3x = -1$이므로 $\frac{1}{5\pi}(10 + 6\cos 4t)$이다. 시각 $0$에 가장 크고, 시각 $\frac\pi4$에는 그 사분의 일로 줄었다가 시각 $\frac\pi2$에 되돌아온다.

**3.** 시각은 $\cos 4t$로만 들어가므로 가장 짧은 주기는 $\frac\pi2$이다. [[quantum-revivals|처음 모양이 되살아나는 때]]의 (3)의 $T = \frac{4\ell^2}{\pi} = 4\pi$의 팔분의 일이다. 이 상태에는 홀수 번째 준위만 들어 있어서 준위의 차 $\frac{9 - 1}{2} = 4$가 크기 때문이다.
:::

:::exercise[갑자기 두 배로 넓어진 상자]
입자가 상자 $(0, 1)$의 바닥 상태 $\sqrt2\sin\pi x$에 있다. 시각 $0$에 오른쪽 벽이 순식간에 $x = 2$로 물러나고 상태는 그대로라고 하자. 곧 $Q = (0, 2)$이고 처음 상태 $u_0$은 $(0, 1)$에서 $\sqrt2\sin\pi x$, $[1, 2)$에서 $0$인 함수가 준다.

1. 새 상자의 준위 $E_k$마다 그 에너지가 나올 확률을 구하라. 옛 에너지 $\frac{\pi^2}{2}$이 나올 확률은 얼마인가?
2. 벽이 물러난 뒤 에너지의 평균은 얼마인가?
3. $u_0$은 새 상자의 생성작용소의 정의역에 드는가?
4. 입자가 오른쪽 절반에서 확실히 발견되는 시각이 있는가?
:::

:::solution
**1.** [[particle-in-a-box|상자 안의 입자]]의 (1)에서 $\ell = 2$이면 $E_k = \frac{k^2\pi^2}{8}$이고 정상상태는 $\sin\frac{k\pi x}{2}$이다. 계수는
$$
c_k = \sqrt2\int_0^1\sin\pi x\,\sin\frac{k\pi x}{2}\,dx
$$
이다. $k = 2$이면 $c_2 = \frac{1}{\sqrt2}$이다. $k \ne 2$이면 곱을 코사인의 차로 바꾸어 적분하여
$$
c_k = \frac{4\sqrt2\,\sin\frac{k\pi}{2}}{\pi(4 - k^2)}
$$
를 얻는다. 따라서 확률은 $k = 2$에서 $\frac12$, 홀수 $k$에서 $\frac{32}{\pi^2(k^2 - 4)^2}$, $2$가 아닌 짝수 $k$에서 $0$이다. $E_2 = \frac{\pi^2}{2}$이므로 옛 에너지가 나올 확률은 $\frac12$이다. 바닥 상태일 확률은 $\frac{32}{9\pi^2} \approx 0.360$이다.

**2.** 그대로 $\frac{\pi^2}{2}$이다. $h$를 $(0, 1)$에서 $\sqrt2\,\pi\cos\pi x$, $(1, 2)$에서 $0$인 함수라 하자. 옛 바닥 상태는 [[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]의 (1)에 의해 $\mathbf{H}^1_0((0, 1); \mathbb{C})$의 원소이므로 $C_c^\infty((0, 1); \mathbb{C})$의 함수로 그 노름에서 어림된다. 어림하는 함수를 $0$으로 늘이면 $u_0 \in \mathbf{H}^1_0((0, 2); \mathbb{C})$이고 $\mathsf{D}_1u_0$은 $h$가 준다. 그래서 같은 항목의 (3)에 의해 평균은
$$
\tfrac12\lVert \mathsf{D}_1u_0 \rVert^2 = \int_0^1\pi^2\cos^2\pi x\,dx = \frac{\pi^2}{2}
$$
이다. 벽이 순식간에 물러나면 입자는 벽에 일을 하지 않는다.

**3.** 들지 않는다. 같은 항목의 (2)의 (iii)에 의해 $\sum E_k^2|c_k|^2 < \infty$이어야 한다. 그런데 홀수 $k$에서
$$
E_k^2|c_k|^2 = \frac{\pi^2k^4}{2(k^2 - 4)^2}
$$
은 $\frac{\pi^2}{2}$으로 가므로 급수가 발산한다. $x = 1$에서 꺾인 점 때문이다.

**4.** 있다. [[quantum-revivals|처음 모양이 되살아나는 때]]의 (3)에서 $\ell = 2$이면 $T = \frac{16}{\pi}$이고 $U(\frac T2)u_0 = -Ru_0$이다. $Ru_0$은 $u_0$을 $x = 1$에 대하여 뒤집은 것이므로 시각 $\frac8\pi$에는 오른쪽 절반에서 확실히 발견된다. 상태는 부호를 빼면 거울에 비친 처음 상태이다.
:::

:::exercise[몇 항까지 더하면 되는가]
[[schrodinger-equation-by-eigenfunctions|고유함수로 푸는 슈뢰딩거 방정식]]에서 $V = 0$인 경우를 생각하자. $(\lambda_k)$, $(e_k)$, $A$는 그 항목의 것이고, $N$은 $\lambda_{N+1} > 0$인 자연수이다. $u \in \mathbf{L}^2(\Omega; \mathbb{C})$의 급수를 $N$항까지 더한 것의 오차의 제곱을 $\delta_N = \sum_{k > N}|\langle u, e_k \rangle|^2$이라 하자.

1. $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이면 $\delta_N \le \frac{\mathfrak{a}(u, u)}{\lambda_{N+1}}$이고, $u \in D(A)$이면 $\delta_N \le \frac{\lVert Au \rVert^2}{\lambda_{N+1}^2}$임을 보여라.
2. $(0, 1)$에서 처음 상태가 $\sqrt{30}\,x(1 - x)$라 하자. 모든 시각에 오차의 노름이 $0.01$ 이하이게 하는 $N$을 1의 두 부등식에서 하나씩 구하라. 실제로 필요한 가장 작은 $N$은 얼마인가?
3. 시각이 커지면 더 적은 항으로 충분해지는가?
:::

:::solution
**1.** 모든 $k$에서 $\lambda_k = \mathfrak{a}(e_k, e_k) = \frac12\lVert \mathsf{D}e_k \rVert^2 \ge 0$이다. 그 항목의 (3)에 의해
$$
\begin{aligned}
\mathfrak{a}(u, u) &= \sum_{k=1}^\infty\lambda_k|\langle u, e_k \rangle|^2 \\
&\ge \lambda_{N+1}\sum_{k > N}|\langle u, e_k \rangle|^2
\end{aligned}
$$
이다. $u \in D(A)$이면 $Ae_k = \lambda_ke_k$와 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (2)의 (i)에서 $\langle Au, e_k \rangle = \lambda_k\langle u, e_k \rangle$이므로 $\lVert Au \rVert^2 = \sum\lambda_k^2|\langle u, e_k \rangle|^2$이고, 같은 방법으로 둘째 부등식을 얻는다.

**2.** [[particle-in-a-box|상자 안의 입자]]의 (3)에서 $\mathfrak{a}(u, u) = 5$, $\lVert Au \rVert^2 = 30$이고 $\lambda_k = \frac{k^2\pi^2}{2}$이다. 오차의 제곱이 $10^{-4}$ 이하이면 된다.

첫째 부등식에서는 $(N + 1)^2 \ge \frac{10^5}{\pi^2} \approx 10132$이면 되므로 $N + 1 = 101$, 곧 $N = 100$이다. 둘째 부등식에서는 $(N + 1)^4 \ge \frac{1.2 \times 10^6}{\pi^4} \approx 12319$이면 되므로 $N + 1 = 11$, 곧 $N = 10$이다.

실제 계수를 쓰면 $\delta_N$은 $\frac{960}{\pi^6k^6}$을 $N$보다 큰 홀수 $k$에서 더한 것이다. $\delta_1 = \delta_2 = 1 - \frac{960}{\pi^6} \approx 1.44 \times 10^{-3}$이고 $\delta_3 \approx 7.5 \times 10^{-5}$이므로 $N = 3$이면 된다. 계수를 모를 때에도 쓸 수 있는 어림은 그만큼 넉넉하고, 상태에 대하여 더 많이 알수록 나아진다.

**3.** 아니다. 시각 $t$의 계수는 $e^{-i\lambda_kt}\langle u, e_k \rangle$이어서 절댓값이 그대로이고, 오차의 제곱은 모든 시각에 $\delta_N$이다.
:::

:::exercise[좌우로 대칭인 상태의 되살아남]
$\ell > 0$이고 $U$는 구간 $(0, \ell)$에 대한 [[particle-in-a-box|상자 안의 입자]]의 군이다. $T = \frac{4\ell^2}{\pi}$이고, $R$은 구간의 가운데에 대하여 뒤집는 사상이다.

1. $Ru = u$이면 $U(\frac T8)u = e^{-i\pi/4}u$임을 보여라.
2. $Ru = -u$이면 $U(\frac T4)u = u$임을 보여라. 이때 $U(\frac T8)u$가 $u$의 상수배가 아닐 수 있음을 예로 보여라.
3. 1과 2가 [[quantum-revivals|처음 모양이 되살아나는 때]]의 (3)의 (iii)과 맞는지 확인하라.
:::

:::solution
**1.** $s_k$를 $\sqrt{\frac2\ell}\sin\frac{k\pi x}{\ell}$가 주는 원소라 하자. $\sin\frac{k\pi(\ell - x)}{\ell} = (-1)^{k+1}\sin\frac{k\pi x}{\ell}$이므로 $Rs_k = (-1)^{k+1}s_k$이다. $R$은 내적을 보존하고 $RR = 1$이므로 $\langle u, s_k \rangle = \langle Ru, Rs_k \rangle = (-1)^{k+1}\langle u, s_k \rangle$이고, 짝수 $k$의 계수는 모두 $0$이다.

$\frac T8 = \frac{\ell^2}{2\pi}$이므로 $E_k\cdot\frac T8 = \frac{k^2\pi}{4}$이다. 홀수의 제곱을 $8$로 나눈 나머지는 $1$이므로 홀수 $k$에서 $e^{-ik^2\pi/4} = e^{-i\pi/4}$이다. 모든 계수에 같은 수가 곱해진다.

**2.** 이번에는 홀수 $k$의 계수가 모두 $0$이다. $k = 2j$이면 $E_k\cdot\frac T4 = 2\pi j^2$이므로 모든 계수가 그대로이다. 시각 $\frac T8$에는 $e^{-i\pi j^2} = (-1)^j$이 곱해진다. $u = s_2 + s_4$이면 $U(\frac T8)u = -s_2 + s_4$이고 이것은 $u$의 상수배가 아니다.

**3.** 그 식은 $U(\frac T4)u = \frac{e^{-i\pi/4}}{\sqrt2}(u - iRu)$이다. $Ru = -u$이면 $1 + i = \sqrt2e^{i\pi/4}$이므로 오른쪽은 $u$이다. $Ru = u$이면 $1 - i = \sqrt2e^{-i\pi/4}$이므로 오른쪽은 $e^{-i\pi/2}u$이고, 1을 두 번 쓴 것과 같다.
:::

:::exercise[자속이 있는 고리는 언제 되살아나는가]
$\theta \in \mathbb{R}$이고 $U^\theta$, $w_k$, $\kappa_k$는 [[particle-on-a-circle|원 위의 입자]]의 것이다.

1. $f : \mathbb{R} \to \mathbb{C}$가 연속이고 모든 $x$에서 $f(x + 2\pi) = e^{i\theta}f(x)$라 하자. $x$에서의 값이 $f(x - 2\theta)$인 함수를 $f_\theta$라 하면
   $$
   U^\theta(4\pi)Jf = e^{i\theta^2/(2\pi)}Jf_\theta
   $$
   임을 보여라.
2. $t \ne 0$과 절댓값이 $1$인 $\gamma$가 있어 모든 $u$에서 $U^\theta(t)u = \gamma u$인 것은 정확히 $\frac\theta\pi$가 유리수일 때임을 보여라.
3. $\theta$가 어떤 수이든 시각 $4\pi$에 확률밀도는 처음과 어떤 관계인가?
:::

:::solution
$\phi = \frac{\theta}{2\pi}$로 쓰면 $\kappa_k = k + \phi$이다.

**1.** $f_\theta\overline{w_k}$와 $f\,\overline{w_k}$는 연속인 $2\pi$-주기함수이므로 적분할 구간을 옮겨도 된다. $w_k(x + 2\theta) = e^{2i\theta\kappa_k}w_k(x)$이므로
$$
\langle Jf_\theta, Jw_k \rangle = e^{-2i\theta\kappa_k}\langle Jf, Jw_k \rangle
$$
이다. $2\theta\kappa_k = 4\pi k\phi + 4\pi\phi^2$이다. 한편
$$
\begin{aligned}
\tfrac12\kappa_k^2\cdot4\pi &= 2\pi k^2 + 4\pi k\phi + 2\pi\phi^2 \\
&= 2\pi k^2 + 2\theta\kappa_k - 2\pi\phi^2
\end{aligned}
$$
이므로 $e^{-i\kappa_k^2\cdot4\pi/2} = e^{2\pi i\phi^2}e^{-2i\theta\kappa_k}$이다. $2\pi\phi^2 = \frac{\theta^2}{2\pi}$이므로 양쪽의 모든 계수가 같다.

**2.** 그런 $t$, $\gamma$가 있는 것은 정확히 $e^{-it\kappa_k^2/2}$이 $k$에 상관없을 때, 곧 모든 $k$에서 $\frac t2(\kappa_k^2 - \kappa_0^2) = \frac t2(k^2 + 2k\phi)$가 $2\pi$의 정수배일 때이다.

그렇다고 하자. $k = 1$과 $k = -1$에서 $\frac t2(1 + 2\phi) = 2\pi a$, $\frac t2(1 - 2\phi) = 2\pi b$인 정수 $a$, $b$가 있다. 더하면 $t = 2\pi(a + b)$이고 $t \ne 0$이므로 $a + b \ne 0$이다. 빼면 $2\phi t = 2\pi(a - b)$이므로
$$
\frac\theta\pi = 2\phi = \frac{a - b}{a + b}
$$
는 유리수이다.

거꾸로 정수 $p$와 자연수 $q$가 있어 $2\phi = \frac pq$라 하자. $t = 4\pi q$이면 $\frac t2(k^2 + 2k\phi) = 2\pi(qk^2 + pk)$이므로 조건이 성립한다.

**3.** 1의 상태에서는 시각 $4\pi$의 확률밀도가 처음 것을 $2\theta$만큼 돌린 것이다. $\frac\theta\pi$가 무리수이면 모든 상태가 한꺼번에 제자리로 돌아오는 시각은 없지만, 모양은 $4\pi$마다 되살아나고 놓인 자리만 달라진다.
:::

:::exercise[벽을 다루는 방법 고르기]
다음 문제마다 영상, 고유함수 급수, 되살아남의 공식 가운데 알맞은 것을 골라 답하라. 퍼텐셜은 모두 $0$이다.

1. 반직선 $x > 0$, 벽에서 $0$, 처음 상태 $xe^{-x^2/2}$. 모든 시각의 해를 구하라.
2. 반직선 $x > 0$, 벽에서 미분계수가 $0$, 처음 상태 $e^{-x^2/2}$. 모든 시각의 해를 구하라.
3. 상자 $(0, 1)$, 처음 상태는 $(0, \frac12)$의 한 부분에만 있는 아무 상태. 시각 $\frac2\pi$에 왼쪽 절반에 있을 확률을 구하라.
4. 둘레가 $2\pi$인 원($\theta = 0$), 처음 상태 $\cos^3x$. 모든 시각의 해를 구하라.
5. $[0, 1]$에서 두 번 연속미분가능하고 영함수가 아닌 $\varphi$가 $-\frac12\varphi'' = E\varphi$, $\varphi(0) = 0$, $\varphi'(1) = 0$을 만족한다. 이런 $E$를 모두 구하라.
:::

:::solution
$z = 1 + it$로 쓰고 $z^{-1/2}$은 실수부가 양수인 제곱근이다.

**1.** 영상을 쓴다. 처음 상태를 홀로 늘인 것은 같은 식 $xe^{-x^2/2}$이다. 공간 전체의 가우스 해 $z^{-1/2}e^{-x^2/(2z)}$을 $x$로 미분하고 부호를 바꾸면 $xe^{-x^2/2}$에서 출발한 해 $xz^{-3/2}e^{-x^2/(2z)}$이다($z^{-3/2} = z^{-1}z^{-1/2}$). [[images-for-the-schrodinger-equation|슈뢰딩거 방정식의 영상법]]의 (1)에 의해 이것을 $x > 0$으로 제한한 것이 답이다.

**2.** 역시 영상을 쓴다. 짝으로 늘인 것이 $e^{-x^2/2}$이므로 $z^{-1/2}e^{-x^2/(2z)}$을 제한하면 된다.

**3.** 처음 상태를 모르므로 급수로는 풀 수 없고 되살아남의 공식을 쓴다. [[quantum-revivals|처음 모양이 되살아나는 때]]의 (3)에서 $\ell = 1$이면 $T = \frac4\pi$이고 $\frac2\pi = \frac T2$이다. 그때 상태는 $-Ru$이므로 입자는 오른쪽 절반에만 있고, 왼쪽에 있을 확률은 $0$이다.

**4.** 고유함수로 나누면 유한한 합이다. $\cos^3x = \frac34\cos x + \frac14\cos 3x$이고, [[particle-on-a-circle|원 위의 입자]]의 (1)의 (i)에서 $\cos kx$는 에너지가 $\frac{k^2}{2}$인 두 상태의 합이므로 해는
$$
\tfrac34\cos x\,e^{-it/2} + \tfrac14\cos 3x\,e^{-9it/2}
$$
이다.

**5.** 영상의 생각으로 아는 상자에 옮긴다. $\varphi$를 $x = 1$에 대하여 짝으로 늘인 것을 $\psi$라 하자. 곧 $1 < x \le 2$에서 $\psi(x) = \varphi(2 - x)$이다. $\varphi'(1) = 0$이고 양쪽의 이계 도함수가 $-2E\varphi(1)$로 같으므로 $\psi$는 $[0, 2]$에서 두 번 연속미분가능하고 $-\frac12\psi'' = E\psi$, $\psi(0) = \psi(2) = 0$이다. 식에 $\overline\psi$를 곱해 적분하면 $E\int_0^2|\psi|^2 = \frac12\int_0^2|\psi'|^2 > 0$이므로 $E > 0$이다. 그래서 $\psi$는 상자 $(0, 2)$의 정상상태의 모양 $\sin\frac{k\pi x}{2}$의 상수배이고, $x = 1$에 대하여 대칭이려면 $k$가 홀수이어야 한다. 거꾸로 홀수 $k$의 $\sin\frac{k\pi x}{2}$는 두 조건을 만족한다. 에너지는
$$
\frac{(2j - 1)^2\pi^2}{8} \quad (j = 1, 2, 3, \dots)
$$
이다. 가장 낮은 값은 양 끝이 모두 $0$인 상자의 사분의 일이다.
:::
