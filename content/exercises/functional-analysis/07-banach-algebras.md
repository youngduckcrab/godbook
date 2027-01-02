---
written_by: Claude
status: reviewed
sources:
  - ref: arcozzi-functional-analysis
    loc: "Lemma 6.7 (p.160) — 문제 '한꺼번에 0 이 되지 않는 원소들'과 같은 발상(f_1g_1 + ⋯ + f_ng_n = 1 이 풀리는 것을 f_1, …, f_n 이 생성하는 아이디얼이 대수 전체인 것으로 읽는다. 책의 대수는 H^∞(D) 이다)"
  - ref: arcozzi-functional-analysis
    loc: "§6.4 의 예 (iii) (p.152) — 문제 '도함수까지 재는 노름을 준 함수의 대수'의 대수 C^1[0, 1] 과 그 노름(책은 가환 바나흐 대수의 예로 이름만 든다)"
added: 2027-01-02
---

:::exercise[계수가 음이 아닌 원소의 스펙트럼 반지름]
합성곱을 곱으로 하는 바나흐 대수 $A = \ell^1(\mathbb{Z})$에서 생각한다.

1. $a \in A$이고 모든 정수 $k$에서 $a(k)$가 $0$ 이상인 실수이면 $\operatorname{spr}(a) = \lVert a \rVert_{\ell^1}$임을 보여라.
2. $\operatorname{Sp}_A(e_1 + e_{-1})$과 $\operatorname{Sp}_A(e_1 - e_{-1})$을 구하라. 1의 역이 성립하는가?
3. 실수 $\mu > 2$에 대하여 $\mu e_0 - (e_1 + e_{-1})$이 가역원임을 보이고, 그 역의 노름을 구하라.
:::

:::solution
[[wiener-lemma|위너 보조정리]]의 기호로 $z \in \mathbb{T}$에서 $f_a(z) = \sum_{k \in \mathbb{Z}} a(k)z^k$이라 쓴다.

**1.** $f_a(1) = \sum_{k \in \mathbb{Z}} a(k) = \lVert a \rVert_{\ell^1}$이다. 위너 보조정리의 (1)에 의해 $\operatorname{spr}(a) \ge |f_a(1)| = \lVert a \rVert_{\ell^1}$이고, [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 (2)의 (i)에 의해 $\operatorname{spr}(a) \le \lVert a \rVert_{\ell^1}$이다.

**2.** $z \in \mathbb{T}$이면 $z^{-1} = \overline{z}$이다. $a = e_1 + e_{-1}$이면 $f_a(z) = z + \overline{z} = 2\operatorname{Re} z$이고, $b = e_1 - e_{-1}$이면 $f_b(z) = z - \overline{z} = 2i\operatorname{Im} z$이다. $z$가 $\mathbb{T}$를 움직일 때 $\operatorname{Re} z$와 $\operatorname{Im} z$의 값 전체는 각각 $[-1, 1]$이므로 위너 보조정리의 (1)에 의해
$$
\begin{aligned}
&\operatorname{Sp}_A(e_1 + e_{-1}) = [-2, 2], \\
&\operatorname{Sp}_A(e_1 - e_{-1}) \\
&\quad = \{is : -2 \le s \le 2\}
\end{aligned}
$$
이다. 1의 역은 성립하지 않는다. $b = e_1 - e_{-1}$에서 $\operatorname{spr}(b) = 2 = \lVert b \rVert_{\ell^1}$이지만 $b(-1) = -1$이다.

**3.** $a = e_1 + e_{-1}$이라 하자. $\lVert \mu^{-1}a \rVert_{\ell^1} = 2\mu^{-1} < 1$이므로 [[banach-algebra|바나흐 대수]]의 (2)의 (ii)에 의해 $\mu e_0 - a = \mu(e_0 - \mu^{-1}a)$는 가역원이고 그 역은
$$
b = \sum_{n=0}^{\infty} \mu^{-n-1}a^n
$$
이다. 계수가 $0$ 이상인 두 원소의 합성곱은 계수가 $0$ 이상이므로 모든 $a^n$의 계수는 $0$ 이상이다. 각 좌표는 노름에 대하여 연속이므로 $b$의 계수도 $0$ 이상이다. $f_b(1)$은 $f_{\mu e_0 - a}(1) = \mu - 2$의 역수이므로, 1의 계산에 의해
$$
\lVert b \rVert_{\ell^1} = f_b(1) = \frac{1}{\mu - 2}
$$
이다. 바나흐 대수의 (2)의 (ii)가 주는 어림 $(|\mu| - \lVert a \rVert_{\ell^1})^{-1}$과 같은 값이다.
:::

:::exercise[가까운 두 멱등원]
$A$가 바나흐 대수이고 $p, q \in A$가 $p^2 = p$, $q^2 = q$, $\operatorname{spr}(p - q) < 1$을 만족한다고 하자.

1. $pq = qp$이면 $p = q$임을 보여라.
2. $pq = qp$라는 가정이 없어도 $p = wqw^{-1}$인 가역원 $w \in A$가 있음을 보여라. $w = pq + (1 - p)(1 - q)$와 $w' = qp + (1 - q)(1 - p)$의 곱을 계산해 보아라.
3. $p \ne q$이고 $\operatorname{spr}(p - q) = 0$인 예를 $M_{2 \times 2}(\mathbb{C})$에서 찾아라.
:::

:::solution
$u = p - q$라 하자.

**1.** $pq = qp$이므로 $u^2 = p + q - 2pq$이고
$$
\begin{aligned}
u^3 &= (p + q - 2pq)(p - q) \\
&= (p + pq - 2pq) \\
&\quad - (pq + q - 2pq) \\
&= p - q = u
\end{aligned}
$$
이다. 따라서 $0$ 이상인 모든 정수 $n$에서 $u^{2n+1} = u$이다. $\operatorname{spr}(u) < \alpha < 1$인 $\alpha$를 잡으면 [[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 (2)의 (ii)에 의해 $C > 0$이 있어 모든 $n$에서 $\lVert u \rVert_A = \lVert u^{2n+1} \rVert_A \le C\alpha^{2n+1}$이다. 오른쪽은 $0$으로 수렴하므로 $u = 0$이다.

**2.** $q(1 - q) = 0$이므로
$$
ww' = pqp + (1 - p)(1 - q)(1 - p)
$$
이고, 뒤의 항을 펼치면
$$
\begin{aligned}
&(1 - p) - (1 - p)q(1 - p) \\
&\quad = 1 - p - q + pq + qp - pqp
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
ww' &= 1 - (p + q - pq - qp) \\
&= 1 - u^2
\end{aligned}
$$
이다. $p$와 $q$의 역할을 바꾸면 $w$와 $w'$이 서로 바뀌고 $u^2$은 그대로이므로 $w'w = 1 - u^2$이다.

바나흐 대수의 스펙트럼 반지름의 (5)의 (i)에 의해 $\operatorname{spr}(u^2) = \operatorname{spr}(u)^2 < 1$이므로 $1 \notin \operatorname{Sp}_A(u^2)$이고 $1 - u^2$은 가역원이다. 그러면 $w'(1 - u^2)^{-1}$은 $w$의 오른쪽 역이고 $(1 - u^2)^{-1}w'$은 왼쪽 역이므로 $w$는 가역원이다. 또 $p(1 - p) = 0$이고 $(1 - q)q = 0$이므로
$$
pw = pq = wq
$$
이다. 오른쪽에 $w^{-1}$을 곱하면 $p = wqw^{-1}$이다.

**3.** 다음과 같이 둔다.
$$
p = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \quad
q = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}
$$
$p^2 = p$이고 $q^2 = q$이며 $p \ne q$이다. $p - q$는 $(1, 2)$ 성분만 $-1$인 행렬이므로 $(p - q)^2 = 0$이고, 바나흐 대수의 스펙트럼 반지름의 (5)의 (i)에 의해 $\operatorname{spr}(p - q)^2 = \operatorname{spr}(0) = 0$이다. 여기서 $pq = q$이고 $qp = p$이므로 1에 어긋나지 않는다.
:::

:::exercise[시간이 흐르면 사라지는 지수함수]
$A$가 바나흐 대수이고 $a \in A$라 하자. 실수 $t$에 대하여 정칙함수 $\exp(tz)$에 $a$를 대입한 것을 $\exp(ta)$로 쓴다.

1. 다음 두 조건이 서로 같은 말임을 보여라.
   - (a) $t \to \infty$일 때 $\lVert \exp(ta) \rVert_A$가 $0$으로 수렴한다.
   - (b) 모든 $\lambda \in \operatorname{Sp}_A(a)$에서 $\operatorname{Re} \lambda < 0$이다.
2. $A = M_{2 \times 2}(\mathbb{C})$에서 (b)를 만족하지만 $\lVert \exp(a) \rVert_A > 1$인 $a$를 찾아라.
:::

:::solution
**1.** [[holomorphic-functional-calculus|정칙 함수 계산]]의 (4)에 의해 실수 $t$마다
$$
\begin{aligned}
&\operatorname{Sp}_A(\exp(ta)) \\
&\quad = \{\exp(t\lambda) : \lambda \in \operatorname{Sp}_A(a)\}
\end{aligned}
$$
이다. 또 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (2)에 의해 $|\exp(t\lambda)| = \exp(t\operatorname{Re} \lambda)$이다.

*(a)이면 (b)이다.* $\lambda \in \operatorname{Sp}_A(a)$라 하자. [[banach-algebra|바나흐 대수]]의 (2)의 (v)에 의해 $\exp(t\operatorname{Re} \lambda) \le \lVert \exp(ta) \rVert_A$이므로 $t \to \infty$일 때 $\exp(t\operatorname{Re} \lambda)$는 $0$으로 수렴한다. 따라서 $\operatorname{Re} \lambda < 0$이다.

*(b)이면 (a)이다.* $\operatorname{Sp}_A(a)$는 공집합이 아닌 콤팩트 집합이므로([[spectral-radius-in-a-banach-algebra|바나흐 대수의 스펙트럼 반지름]]의 (1)) 그 위에서 $\operatorname{Re} \lambda$의 최댓값 $-m$이 있고 $m > 0$이다. $b = \exp(a)$라 하면 $\operatorname{spr}(b) = \exp(-m) < 1$이다. $\operatorname{spr}(b) < \alpha < 1$인 $\alpha$를 잡으면 스펙트럼 반지름의 (2)의 (ii)에 의해 $C > 0$이 있어 $0$ 이상인 모든 정수 $n$에서 $\lVert b^n \rVert_A \le C\alpha^n$이다.

$s \ge 0$이 실수이면 정칙 함수 계산의 (3)의 (ii)에 의해 $\exp(sa) = \sum_{n=0}^{\infty} \frac{s^n}{n!}a^n$이므로 $\lVert \exp(sa) \rVert_A \le \exp(s\lVert a \rVert_A)$이다. $t \ge 0$을 정수 $n \ge 0$과 $0 \le s < 1$로 $t = n + s$로 쓰자. 함수의 등식 $\exp(tz) = \exp(z)^n\exp(sz)$와 정칙 함수 계산의 (2)의 (i)에 의해 $\exp(ta) = b^n\exp(sa)$이다. $n > t - 1$이므로
$$
\begin{aligned}
\lVert \exp(ta) \rVert_A &\le C\alpha^n \exp(\lVert a \rVert_A) \\
&\le C\exp(\lVert a \rVert_A)\,\alpha^{t-1}
\end{aligned}
$$
이고 오른쪽은 $t \to \infty$일 때 $0$으로 수렴한다.

**2.** 다음과 같이 둔다.
$$
\begin{aligned}
N &= \begin{pmatrix} 0 & 5 \\ 0 & 0 \end{pmatrix}, \\
a &= -1 + N = \begin{pmatrix} -1 & 5 \\ 0 & -1 \end{pmatrix}
\end{aligned}
$$
$a$의 고윳값은 $-1$뿐이므로 (b)가 성립한다. $N^2 = 0$이고 $\operatorname{spr}(a + 1) = \operatorname{spr}(N) = 0$이다. $\exp(z) = \exp(-1)\sum_{n=0}^{\infty} \frac{1}{n!}(z + 1)^n$이므로 정칙 함수 계산의 (3)의 (ii)를 $z_0 = -1$에 쓰면
$$
\begin{aligned}
\exp(a) &= \exp(-1)\,(1 + N) \\
&= \exp(-1)\begin{pmatrix} 1 & 5 \\ 0 & 1 \end{pmatrix}
\end{aligned}
$$
이다. 이 행렬은 단위벡터 $(0, 1)$을 길이가 $5\exp(-1)$ 이상인 벡터로 보낸다. $\exp(1) < 3$이므로 $\lVert \exp(a) \rVert_A \ge 5\exp(-1) > \frac{5}{3} > 1$이다. 끝에는 $0$으로 가더라도 처음에는 커질 수 있다.
:::

:::exercise[한꺼번에 0 이 되지 않는 원소들]
1. $A$가 가분인 가환 바나흐 대수이고 $n$이 자연수이며 $a_1, \dots, a_n \in A$라 하자. $a_1b_1 + \dots + a_nb_n = 1$인 $b_1, \dots, b_n \in A$가 있는 것은 정확히, $\chi(a_1) = \dots = \chi(a_n) = 0$인 $\chi \in \operatorname{Mult}(A)$가 없을 때임을 보여라.
2. $\ell^1(\mathbb{Z})$에서 $a_1 = e_0 + e_1$과 $a_2 = e_0 + e_2$는 둘 다 가역원이 아님을 보이고, $a_1 \ast b_1 + a_2 \ast b_2 = e_0$인 $b_1, b_2$가 있음을 1로 보인 뒤 한 쌍을 구하라.
3. $n < 0$에서 $b(n) = 0$인 $b \in \ell^1(\mathbb{Z})$ 전체를 $B$라 하자. $c_1 = 2e_1 - e_0$과 $c_2 = 4e_2 - e_0$은 $B$의 원소이고 둘 다 $\ell^1(\mathbb{Z})$의 가역원이지만, $c_1 \ast b_1 + c_2 \ast b_2 = e_0$인 $b_1, b_2 \in B$는 없음을 보여라.
:::

:::solution
**1.** 그런 $b_j$가 있고 $\chi \in \operatorname{Mult}(A)$이면 $\sum_{j=1}^{n} \chi(a_j)\chi(b_j) = \chi(1) = 1$이므로 $\chi(a_j)$가 모두 $0$일 수 없다.

거꾸로 그런 $b_j$가 없다고 하자. $I = \{a_1b_1 + \dots + a_nb_n : b_1, \dots, b_n \in A\}$는 $A$의 아이디얼이고 $1 \notin I$이므로 진아이디얼이다. [[character-of-a-commutative-banach-algebra|곱셈적 범함수]]의 (3)과 (7)에 의해 $I \subseteq \operatorname{Ker} \chi$인 $\chi \in \operatorname{Mult}(A)$가 있다. $a_1, \dots, a_n \in I$이므로 이 $\chi$에서 $\chi(a_1) = \dots = \chi(a_n) = 0$이다.

**2.** $z \in \mathbb{T}$에서 $f_{a_1}(z) = 1 + z$이고 $f_{a_2}(z) = 1 + z^2$이다. $f_{a_1}(-1) = 0$, $f_{a_2}(i) = 0$이므로 [[wiener-lemma|위너 보조정리]]의 (1)에 의해 둘 다 스펙트럼이 $0$을 원소로 갖고, 따라서 가역원이 아니다.

[[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (7)의 (i)에 의해 $\ell^1(\mathbb{Z})$는 가분이다. 위너 보조정리의 (1)에 의해 곱셈적 범함수는 모두 어떤 $z \in \mathbb{T}$에서의 값 $f_a(z)$를 주는 것이다. $1 + z = 0$이면 $z = -1$이고 이때 $1 + z^2 = 2 \ne 0$이므로 두 원소를 함께 $0$으로 보내는 것은 없다. 1에 의해 $b_1$, $b_2$가 있다. 실제로 $(1 - z)(1 + z) + (1 + z^2) = 2$이므로
$$
b_1 = \tfrac{1}{2}(e_0 - e_1), \qquad b_2 = \tfrac{1}{2}e_0
$$
으로 두면
$$
\begin{aligned}
&a_1 \ast b_1 + a_2 \ast b_2 \\
&\quad = \tfrac{1}{2}(e_0 - e_2) + \tfrac{1}{2}(e_0 + e_2) = e_0
\end{aligned}
$$
이다.

**3.** $|z| = 1$이면 $|2z| = 2 > 1$이고 $|4z^2| = 4 > 1$이므로 $f_{c_1}(z) = 2z - 1$과 $f_{c_2}(z) = 4z^2 - 1$은 $0$이 아니다. 위너 보조정리의 (3)에 의해 $c_1$과 $c_2$는 $\ell^1(\mathbb{Z})$의 가역원이다.

$b \in B$에 대하여 $\psi(b) = \sum_{n=0}^{\infty} b(n)2^{-n}$이라 하자. $|b(n)2^{-n}| \le |b(n)|$이므로 급수는 절대수렴한다. $\psi$가 곱을 보존함을 보이자. $b, d \in B$이면 $u(k) = b(k)2^{-k}$와 $v(l) = d(l)2^{-l}$은 $0$ 이상인 정수의 집합 위에서 절대합가능하다. [[absolutely-summable-scalar-function|절대합가능한 스칼라값 함수]]의 (8)의 (ii)에 의해 $\psi(b)\psi(d)$는 $0$ 이상인 정수의 순서쌍 $(k, l)$에 대한 $u(k)v(l)$의 합이고, 같은 항목의 (3)의 (iii)에 의해 $k + l$의 값 $n$마다 먼저 더해도 된다. 따라서
$$
\begin{aligned}
&\psi(b)\psi(d) \\
&\quad = \sum_{n=0}^{\infty} 2^{-n}\sum_{k=0}^{n} b(k)\,d(n - k) \\
&\quad = \psi(b \ast d)
\end{aligned}
$$
이다. 마지막 등식은 $k < 0$이거나 $k > n$이면 $b(k)\,d(n - k) = 0$이기 때문이다. 같은 까닭으로 $n < 0$이면 $(b \ast d)(n) = 0$이므로 $b \ast d \in B$이다.

$\psi(c_1) = 2 \cdot \frac{1}{2} - 1 = 0$이고 $\psi(c_2) = 4 \cdot \frac{1}{4} - 1 = 0$이다. $c_1 \ast b_1 + c_2 \ast b_2 = e_0$인 $b_1, b_2 \in B$가 있으면 양쪽에 $\psi$를 써서 $0 = \psi(e_0) = 1$이 되어 모순이다. $\ell^1(\mathbb{Z})$에서는 $c_1$의 역 하나로 풀리는 식이지만, 그 역은 $B$에 들지 않는다.
:::

:::exercise[도함수까지 재는 노름을 준 함수의 대수]
함수 $f : [0, 1] \to \mathbb{C}$ 가운데 실수부 $f_1$과 허수부 $f_2$가 연속미분가능한 것 전체를 $A$라 하고, $f' = f_1' + if_2'$이라 하자. 곱은 점마다의 곱이고 노름은
$$
\lVert f \rVert_A = \lVert f \rVert_\infty + \lVert f' \rVert_\infty
$$
이다.

1. $A$가 가환 바나흐 대수임을 보여라.
2. $u \in A$가 $u(t) = t$라 하자. $u$의 다항식 전체가 $A$에서 조밀함을 보여라. 이것을 써서 $A$의 곱셈적 범함수는 어떤 $t \in [0, 1]$에서의 값을 주는 $\chi_t(f) = f(t)$뿐임을 보여라.
3. $\operatorname{spr}(f) = \lVert f \rVert_\infty$임을 보여라. 모든 $f \in A$에서 $\lVert f \rVert_A \le c \operatorname{spr}(f)$인 실수 $c$가 있는가?
4. 겔판트 변환의 상 $\{\hat{f} : f \in A\}$가 $C(\operatorname{Mult}(A), \mathbb{C})$에서 조밀하고 닫힌집합이 아님을 보여라.
:::

:::solution
**1.** [[continuously-differentiable|연속미분가능한 함수]]의 (3)과 (4)를 실수부와 허수부에 쓰면 $A$는 합, 스칼라배, 곱에 닫혀 있고 $1 \in A$이며 $(fg)' = f'g + fg'$이다. $\lVert \cdot \rVert_A$가 노름인 것은 $f$를 $f'$으로 보내는 사상이 선형이고 $\lVert \cdot \rVert_\infty$가 노름이기 때문이다. $\lVert 1 \rVert_A = 1$이고
$$
\begin{aligned}
\lVert fg \rVert_A &\le \lVert f \rVert_\infty\lVert g \rVert_\infty + \lVert f' \rVert_\infty\lVert g \rVert_\infty \\
&\quad + \lVert f \rVert_\infty\lVert g' \rVert_\infty \\
&\le \lVert f \rVert_A\lVert g \rVert_A
\end{aligned}
$$
이다.

*완비이다.* $(f_n)$이 $A$의 코시 수열이면 $(f_n)$과 $(f_n')$은 고른 노름의 코시 수열이다. [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)의 (i)에 의해 연속함수 $f$와 $g$가 있어 $\lVert f_n - f \rVert_\infty$와 $\lVert f_n' - g \rVert_\infty$가 $0$으로 수렴한다. 실수부와 허수부에 [[uniform-convergence-and-derivative|고른 수렴과 미분]]의 (2)와 (4)를 쓰면 $f \in A$이고 $f' = g$이다. 따라서 $\lVert f_n - f \rVert_A$는 $0$으로 수렴한다. 가분인 것은 2에서 나오고, 여기서는 쓰지 않았다.

**2.** $f \in A$이고 $\varepsilon > 0$이라 하자. 유계 함수의 공간의 (5)의 (ii)에 의해 $\lVert f' - q \rVert_\infty < \varepsilon$인 다항함수 $q$가 있다. $p$를 $p(0) = f(0)$이고 $p' = q$인 다항함수라 하자. $h = f - p$의 실수부 $h_1$과 허수부 $h_2$는 $h_1(0) = h_2(0) = 0$이고 도함수의 절댓값이 $\varepsilon$보다 작다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $h_j(t) = \int_0^t h_j'$이고, [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (2)에 의해 $|h_j(t)| \le \varepsilon$이고 $\lVert h \rVert_\infty \le 2\varepsilon$이다. 따라서 $\lVert f - p \rVert_A \le 3\varepsilon$이다. 다항함수는 $u$의 다항식이므로 조밀하다.

$\chi_t$가 곱셈적 범함수인 것은 정의에서 나온다. 거꾸로 $\chi \in \operatorname{Mult}(A)$라 하고 $s = \chi(u)$라 하자. [[character-of-a-commutative-banach-algebra|곱셈적 범함수]]의 (1)의 (i)에 의해 $s \in \operatorname{Sp}_A(u)$이다. $\lambda \in \mathbb{C} - [0, 1]$이면 $t$에서의 값이 $(\lambda - t)^{-1}$인 함수는 실수부와 허수부가 $0$이 아닌 분모를 갖는 유리함수이므로 연속미분가능하고 $\lambda 1 - u$의 역이다. 따라서 $s \in [0, 1]$이다. 다항식 $p$에서는 $\chi(p(u)) = p(\chi(u)) = p(s)$이므로 $\chi$와 $\chi_s$는 $u$의 다항식에서 같다. 둘 다 연속이고(곱셈적 범함수의 (1)의 (i)) $u$의 다항식이 조밀하므로 $\chi = \chi_s$이다.

**3.** 2에 의해 $A$는 $u$가 생성하는 닫힌 부분대수와 같으므로 [[banach-algebra|바나흐 대수]]의 (6)의 (iii)에 의해 가분이다. [[gelfand-transform|겔판트 변환]]의 (1)과 (6)에 의해
$$
\begin{aligned}
\operatorname{spr}(f) &= \lVert \hat{f} \rVert_\infty \\
&= \sup\{|f(t)| : 0 \le t \le 1\} \\
&= \lVert f \rVert_\infty
\end{aligned}
$$
이다. 그런 $c$는 없다. 자연수 $n$에서 $\operatorname{spr}(u^n) = 1$이지만 $(u^n)' = nu^{n-1}$이므로 $\lVert u^n \rVert_A = 1 + n$이다.

**4.** $\gamma(t) = \chi_t$로 정한 $\gamma : [0, 1] \to \operatorname{Mult}(A)$는 2에 의해 전사이고, $\chi_t(u) = t$이므로 단사이다. 모든 $f \in A$에서 $t$를 $\chi_t(f) = f(t)$로 보내는 함수가 연속이므로 [[locally-convex-topology|반노름이 정하는 위상]]의 (5)의 (iii)에 의해 $\gamma$는 연속이다. 따라서 $F$를 $F \circ \gamma$로 보내는 사상 $C(\operatorname{Mult}(A), \mathbb{C}) \to C([0, 1], \mathbb{C})$는 선형이고 고른 노름을 보존한다. $[0, 1]$은 콤팩트이고 $\operatorname{Mult}(A)$는 하우스도르프이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (3)의 (i)에 의해 $\gamma$는 위상동형사상이고, 이 사상은 전단사이다. $\hat{f} \circ \gamma = f$이므로 겔판트 변환의 상은 $C([0, 1], \mathbb{C})$의 부분집합 $A$로 옮겨진다.

$A$는 다항함수를 모두 원소로 가지므로 유계 함수의 공간의 (5)의 (ii)에 의해 $C([0, 1], \mathbb{C})$에서 조밀하다. $t$에서의 값이 $\bigl|t - \frac{1}{2}\bigr|$인 연속함수는 $\frac{1}{2}$에서 미분가능하지 않으므로 $A$의 원소가 아니다. 곧 $A \ne C([0, 1], \mathbb{C})$이고, 조밀한 $A$는 닫힌집합이 아니다.
:::

:::exercise[콤팩트 작용소만큼 모자란 사영]
$X \ne \{0_X\}$가 $\mathbb{C}$ 위의 가분 바나흐 공간이고 $T \in \mathscr{L}(X)$이며 $K = T^2 - T$가 콤팩트 작용소라 하자.

1. $\frac{1}{4} < c < \frac{3}{4}$이고, 실수부가 $c$인 $\operatorname{Sp}(T)$의 원소가 없는 실수 $c$가 있음을 보여라.
2. $P^2 = P$이고 $PT = TP$이며 $P - T$가 콤팩트 작용소인 $P \in \mathscr{L}(X)$가 있음을 보여라.
3. $T$가 프레드홀름이면 $\operatorname{ind}(T) = 0$임을 보여라.
:::

:::solution
**1.** $\lambda \in \operatorname{Sp}(T)$이고 $r = \operatorname{Re} \lambda$가 $\frac{1}{4} < r < \frac{3}{4}$을 만족한다고 하자. $|\lambda| \ge r$이고 $|\lambda - 1| \ge 1 - r$이므로
$$
|\lambda^2 - \lambda| \ge r(1 - r) > \frac{3}{16}
$$
이다. 마지막 부등식은 $r(1 - r) - \frac{3}{16} = \bigl(r - \frac{1}{4}\bigr)\bigl(\frac{3}{4} - r\bigr)$에서 나온다. [[banach-algebra|바나흐 대수]]의 (3)과 (4)의 (i)에 의해 $\lambda^2 - \lambda \in \operatorname{Sp}(K)$이다.

[[spectrum-of-a-compact-operator|콤팩트 작용소의 스펙트럼]]의 (2)의 (ii)와 (6)에 의해, 절댓값이 $\frac{3}{16}$보다 큰 $\operatorname{Sp}(K)$의 원소는 유한 개이다. 복소수 $\mu$마다 $\lambda^2 - \lambda = \mu$인 $\lambda$는 두 개 이하이므로, 실수부가 $\frac{1}{4}$과 $\frac{3}{4}$ 사이에 있는 $\operatorname{Sp}(T)$의 원소도 유한 개이다. 그 실수부가 아닌 수를 $c$로 잡는다.

**2.** $U_1 = \{z : \operatorname{Re} z > c\}$, $U_2 = \{z : \operatorname{Re} z < c\}$는 서로소인 열린집합이고 $\operatorname{Sp}(T) \subseteq U_1 \cup U_2$이다. $\chi$를 $U_1$에서 $1$, $U_2$에서 $0$인 정칙함수라 하고 $P = \chi(T)$라 하자. $P$는 $\operatorname{Sp}(T) \cap U_1$의 [[riesz-projection|리스 사영]]이므로 그 정리의 (1)의 (ii)와 (iii)에 의해 $P^2 = P$이고 $PT = TP$이다.

$U_1 \cup U_2$에서 함수 $h$를
$$
h(z) =
\begin{cases}
-\dfrac{1}{z} & (z \in U_1) \\[2ex]
\dfrac{1}{1 - z} & (z \in U_2)
\end{cases}
$$
로 정하자. $0 < c < 1$이므로 $0 \notin U_1$이고 $1 \notin U_2$이며 $h$는 정칙이다. $U_1$에서는 $(z^2 - z)h(z) = 1 - z$이고 $U_2$에서는 $(z^2 - z)h(z) = -z$이므로 $U_1 \cup U_2$ 전체에서
$$
\chi(z) - z = (z^2 - z)\,h(z)
$$
이다. [[holomorphic-functional-calculus|정칙 함수 계산]]의 (2)의 (i)과 (ii)에 의해 $P - T = K\,h(T)$이고, [[compact-operator|콤팩트 작용소]]의 (3)에 의해 이것은 콤팩트 작용소이다.

**3.** $T$가 프레드홀름이라 하자. $P = T + (P - T)$이므로 [[stability-of-the-fredholm-index|프레드홀름 지표의 안정성]]의 (3)과 (6)에 의해 $P$는 프레드홀름이고 $\operatorname{ind}(P) = \operatorname{ind}(T)$이다. 모든 $x \in X$는 $x = Px + (x - Px)$이고 $x - Px \in \operatorname{Ker} P$이며 $\operatorname{Ran} P \cap \operatorname{Ker} P = \{0_X\}$이다. 그러므로 $y \in \operatorname{Ker} P$를 그 잉여류로 보내는 사상은 $\operatorname{Ker} P$에서 $X/\operatorname{Ran} P$로 가는 전단사 선형사상이다. 두 공간의 차원이 같으므로 $\operatorname{ind}(P) = 0$이다.
:::
