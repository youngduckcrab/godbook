---
written_by: Claude
status: reviewed
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, Exercise 3.15 의 2, p.17 (특별한 점에서의 값으로 급수의 합을 얻는 것)"
added: 2026-12-23
---

:::exercise[E₄ 와 E₆ 의 열두 번째 계수]
1. $\sigma_3(12)$와 $\sigma_5(12)$를 구하고, $\mathbf{E}_4$와 $\mathbf{E}_6$의 $q$-전개에서 $q^{12}$의 계수를 구하여라.
2. $\mathbf{E}_4$의 $q^n$의 계수가 $17520$인 자연수 $n$을 모두 구하여라.
:::

:::solution
1. $12 = 4 \cdot 3$이고 $4$와 $3$은 서로소이므로 [[divisor-power-sums|약수의 거듭제곱의 합]]의 (3)에 의해
   $$
   \begin{aligned}
   \sigma_3(12) &= \sigma_3(4)\,\sigma_3(3) \\
   &= (1 + 8 + 64)(1 + 27) \\
   &= 73 \cdot 28 = 2044, \\
   \sigma_5(12) &= \sigma_5(4)\,\sigma_5(3) \\
   &= (1 + 32 + 1024) \\
   &\quad \cdot (1 + 243) \\
   &= 1057 \cdot 244 = 257908
   \end{aligned}
   $$
   이다. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)에 의해 $q^{12}$의 계수는 $\mathbf{E}_4$에서 $240 \cdot 2044 = 490560$, $\mathbf{E}_6$에서 $-504 \cdot 257908 = -129985632$이다.
2. $17520 = 240 \cdot 73$이므로 $\sigma_3(n) = 73$인 $n$을 찾으면 된다. "약수의 거듭제곱의 합"의 (2)에 의해 $n^3 \le \sigma_3(n) = 73$이므로 $n \le 4$이다. $\sigma_3(1) = 1$, $\sigma_3(2) = 9$, $\sigma_3(3) = 28$, $\sigma_3(4) = 73$이므로 답은 $n = 4$ 하나이다.
:::

:::exercise[점 (1 + i)/2 에서의 값이 주는 급수]
1. $\mathbf{E}_4\bigl(\frac{1 + i}{2}\bigr) = -4\,\mathbf{E}_4(i)$이고 $\mathbf{E}_6\bigl(\frac{1 + i}{2}\bigr) = 0$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} (-1)^n \sigma_5(n) \exp(-\pi n) \\
   &\quad = \frac{1}{504}
   \end{aligned}
   $$
3. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} (-1)^n \sigma_3(n) \exp(-\pi n) \\
   &\quad < -\frac{1}{48}
   \end{aligned}
   $$
:::

:::solution
1. $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \cdot i = \frac{i}{1 + i} = \frac{1 + i}{2}$이고 이 행렬의 아랫줄은 $(1, 1)$이다. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)과 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)에 의해
   $$
   \mathbf{E}_k\Bigl(\frac{1 + i}{2}\Bigr) = (1 + i)^k\,\mathbf{E}_k(i)
   $$
   이다. $(1 + i)^4 = (2i)^2 = -4$이므로 첫 등식을 얻고, [[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (4)에 의해 $\mathbf{E}_6(i) = 0$이므로 둘째 등식을 얻는다.
2. $z = \frac{1 + i}{2}$이면
   $$
   \begin{aligned}
   q &= \exp(\pi i - \pi) \\
   &= -\exp(-\pi)
   \end{aligned}
   $$
   이므로 $q^n = (-1)^n \exp(-\pi n)$이다. "아이젠슈타인 급수의 q-전개"의 (5)와 1번에 의해
   $$
   \begin{aligned}
   &504 \sum_{n=1}^{\infty} (-1)^n \sigma_5(n) \exp(-\pi n) \\
   &\quad = 1 - \mathbf{E}_6\Bigl(\frac{1 + i}{2}\Bigr) = 1
   \end{aligned}
   $$
   이다.
3. $z = i$에서는 $q = \exp(-2\pi)$이므로 $\mathbf{E}_4(i) = 1 + 240 \sum_{n=1}^{\infty} \sigma_3(n)\exp(-2\pi n) > 1$이다. 1번에 의해
   $$
   \begin{aligned}
   &240 \sum_{n=1}^{\infty} (-1)^n \sigma_3(n) \exp(-\pi n) \\
   &\quad = -4\,\mathbf{E}_4(i) - 1 < -5
   \end{aligned}
   $$
   이고, $240$으로 나누면 오른쪽은 $-\frac{5}{240} = -\frac{1}{48}$이다.
:::

:::exercise[(z + n)⁻⁴ 의 합이 0 이 되는 점]
$z \in \mathfrak{H}$이고 $q = \exp(2\pi i z)$라 하자.

1. $z$에서의 값이 $\frac{1}{1 - q}$인 함수를 $g$라 하자. $\mathbf{D}g = g^2 - g$이고
   $$
   \mathbf{D}^3 g = 6g^4 - 12g^3 + 7g^2 - g
   $$
   임을 보여라. 여기서 $\mathbf{D}^3 g$는 $\mathbf{D}$를 세 번 취한 것이다.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^4} \\
   &\quad = \frac{8\pi^4}{3} \cdot \frac{q(1 + 4q + q^2)}{(1 - q)^4}
   \end{aligned}
   $$
3. $\sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^4} = 0$인 $z \in \mathfrak{H}$를 모두 구하여라.
:::

:::solution
1. $|q| < 1$이므로 $g$가 정해지고 정칙함수이다. 값이 $q$인 함수에 $\mathbf{D}$를 취한 것은 $q$이므로, $(1 - q)g = 1$에 $\mathbf{D}$를 취하면 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (i)에 의해 $-qg + (1 - q)\,\mathbf{D}g = 0$이다. 양변에 $g$를 곱하고 $(1 - q)g = 1$을 쓰면 $\mathbf{D}g = qg^2$이고, $qg = g - 1$이므로 $\mathbf{D}g = g^2 - g$이다. 곱의 법칙을 거듭 쓰면
   $$
   \begin{aligned}
   \mathbf{D}^2 g &= (2g - 1)(g^2 - g) \\
   &= 2g^3 - 3g^2 + g, \\
   \mathbf{D}^3 g &= (6g^2 - 6g + 1)(g^2 - g) \\
   &= 6g^4 - 12g^3 + 7g^2 - g
   \end{aligned}
   $$
   이다.
2. [[lipschitz-formula|립시츠 공식]]의 (2)에 $k = 4$를 넣으면 $(-2\pi i)^4 = 16\pi^4$이고 $3! = 6$이므로
   $$
   \sum_{n \in \mathbb{Z}} \frac{1}{(z + n)^4} = \frac{8\pi^4}{3} \sum_{d=1}^{\infty} d^3 q^d
   $$
   이다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)에 의해 $g(z) = \sum_{d=0}^{\infty} q^d$이므로 $g$의 계수는 모두 $1$이고, "q-전개의 계산과 ∞ 에서의 차수"의 (2)의 (ii)를 세 번 쓰면 $\mathbf{D}^3 g$의 $d$번째 계수는 $d^3$이다. 따라서 $\sum_{d=1}^{\infty} d^3 q^d = (\mathbf{D}^3 g)(z)$이다. 1번의 식에 $g = \frac{1}{1 - q}$을 넣어 통분한 분자는
   $$
   \begin{aligned}
   &6 - 12(1 - q) + 7(1 - q)^2 \\
   &\quad - (1 - q)^3 \\
   &= q + 4q^2 + q^3
   \end{aligned}
   $$
   이다.
3. $q \ne 0$이므로 합이 $0$인 것은 정확히 $q^2 + 4q + 1 = 0$일 때이다. 이 방정식의 두 근은 $-2 + \sqrt{3}$과 $-2 - \sqrt{3}$이고, $|q| < 1$인 것은 $q = -(2 - \sqrt{3})$뿐이다. $2 - \sqrt{3} = \frac{1}{2 + \sqrt{3}}$이므로
   $$
   z_0 = \frac{1}{2} + \frac{\ln(2 + \sqrt{3})}{2\pi}\,i
   $$
   에서 $\exp(2\pi i z_0) = -\frac{1}{2 + \sqrt{3}}$이다. [[q-expansion|주기함수의 q-전개]]의 (1)에 의해 같은 $q$를 주는 점은 정수만큼 다르므로, 답은 정수 $n$에 대한 $z_0 + n$ 전체이다.

$z$가 실수이고 정수가 아니면 합의 모든 항이 양수이므로 합은 $0$이 아니다. 상반평면에서는 항들이 서로 지워지는 점이 있고, 그 허수부는 약 $0.21$이다.
:::

:::exercise[두 수가 모두 홀수인 쌍 위의 합]
$k$를 $4$ 이상인 짝수라 하고, 홀수인 두 정수의 순서쌍 $(m, n)$ 전체의 집합을 $U$라 하자. $z \in \mathfrak{H}$에 대하여
$$
H(z) = \sum_{(m, n) \in U} \frac{1}{(mz + n)^k}
$$
로 쓴다.

1. $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수가 $U$ 위에서 절대합가능하고
   $$
   \begin{aligned}
   H(z) &= (1 + 2^{-k})\,\mathbf{G}_k(z) \\
   &\quad - \mathbf{G}_k(2z) \\
   &\quad - 2^{-k}\,\mathbf{G}_k(z/2)
   \end{aligned}
   $$
   임을 보여라.
2. 모든 양의 실수 $\varepsilon$에 대하여 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$인 모든 $z \in \mathfrak{H}$에서 $|H(z)| < \varepsilon$임을 보여라.
:::

:::solution
1. $(0, 0)$이 아닌 정수의 순서쌍 전체의 집합을 $P$라 하자. [[eisenstein-series|아이젠슈타인 급수]]의 (1)에 의해 $(m, n)$에서의 값이 $(mz + n)^{-k}$인 함수는 $P$ 위에서 절대합가능하므로, [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)에 의해 $P$의 모든 부분집합 위에서 절대합가능하다. $P$의 원소 가운데 $m$이 짝수인 것 전체를 $A$, $n$이 짝수인 것 전체를 $B$라 하자. $U = P - (A \cup B)$이고 $A \cup B$는 서로소인 $A$와 $B - (A \cap B)$의 합집합이므로, 이 함수의 합을 $\Sigma_P$, $\Sigma_A$처럼 줄여 쓰면
   $$
   H(z) = \Sigma_P - \Sigma_A - \Sigma_B + \Sigma_{A \cap B}
   $$
   이다. 세 부분집합 위의 합은 같은 항목의 (4)로 구한다. $(m, n)$을 $(2m, n)$, $(m, 2n)$, $(2m, 2n)$으로 보내는 함수는 $P$에서 각각 $A$, $B$, $A \cap B$로 가는 전단사이고
   $$
   \begin{aligned}
   2mz + n &= m(2z) + n, \\
   mz + 2n &= 2\Bigl(m \cdot \frac{z}{2} + n\Bigr), \\
   2mz + 2n &= 2(mz + n)
   \end{aligned}
   $$
   이므로
   $$
   \begin{aligned}
   \Sigma_A &= \mathbf{G}_k(2z), \\
   \Sigma_B &= 2^{-k}\,\mathbf{G}_k(z/2), \\
   \Sigma_{A \cap B} &= 2^{-k}\,\mathbf{G}_k(z)
   \end{aligned}
   $$
   이다. $\Sigma_P = \mathbf{G}_k(z)$이므로 주장을 얻는다.
2. $\alpha = \mathbf{G}_k(\infty)$라 하자. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (2)에 의해 $\mathbf{G}_k$는 $q$-전개를 가지므로, [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 실수 $Y_0$이 있어 $\operatorname{Im} w \ge Y_0$인 모든 $w \in \mathfrak{H}$에서 $|\mathbf{G}_k(w) - \alpha| < \frac{\varepsilon}{4}$이다. $\operatorname{Im} z \ge 2|Y_0|$이면 $z$, $2z$, $\frac{z}{2}$의 허수부는 모두 $Y_0$ 이상이다. 1번의 식의 오른쪽에서 $\mathbf{G}_k$의 값을 모두 $\alpha$로 바꾼 것은
   $$
   (1 + 2^{-k} - 1 - 2^{-k})\,\alpha = 0
   $$
   이므로
   $$
   \begin{aligned}
   |H(z)| &\le (2 + 2 \cdot 2^{-k}) \cdot \frac{\varepsilon}{4} \\
   &< \varepsilon
   \end{aligned}
   $$
   이다.

$\mathbf{G}_k$의 상수항은 $m = 0$인 쌍에서 나온다. $U$에는 그런 쌍이 없으므로 2번의 극한이 $0$인 것은 자연스럽다.
:::

:::exercise[허수축을 따라 0 으로 갈 때의 Eₖ]
$k$를 $4$ 이상인 짝수라 하자.

1. $t$가 양의 실수이면 $t^k\,\mathbf{E}_k(it) = (-1)^{k/2}\,\mathbf{E}_k(i/t)$임을 보여라.
2. $t$에서의 값이 $t^k\,\mathbf{E}_k(it)$인 함수가 $0^+$에서 $(-1)^{k/2}$으로 수렴함을 보여라.
3. $t$에서의 값이 다음과 같은 두 함수의 $0^+$에서의 극한을 구하여라.
   $$
   \begin{gathered}
   t^4 \sum_{n=1}^{\infty} \sigma_3(n)\exp(-2\pi nt), \\
   t^6 \sum_{n=1}^{\infty} \sigma_5(n)\exp(-2\pi nt)
   \end{gathered}
   $$
:::

:::solution
1. [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)에 의해 $\mathbf{E}_k \in \mathbf{M}_k$이므로, [[modular-form|모듈러 형식과 첨점 형식]]의 (3)에 의해 $\mathbf{E}_k(i/t) = i^k t^k\,\mathbf{E}_k(it)$이다. $k$가 짝수이므로 $i^k = (-1)^{k/2}$이고, 양변에 $(-1)^{k/2}$을 곱하면 된다.
2. $\varepsilon$을 양의 실수라 하자. $\mathbf{E}_k(\infty) = 1$이므로 [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 양의 실수 $Y$가 있어 $s \ge Y$인 모든 실수 $s$에서 $|\mathbf{E}_k(is) - 1| < \varepsilon$이다. $0 < t \le \frac{1}{Y}$이면 $\frac{1}{t} \ge Y$이므로 1번에 의해
   $$
   \begin{aligned}
   &\bigl|t^k\,\mathbf{E}_k(it) - (-1)^{k/2}\bigr| \\
   &\quad = |\mathbf{E}_k(i/t) - 1| < \varepsilon
   \end{aligned}
   $$
   이다.
3. $z = it$이면 $q^n = \exp(-2\pi nt)$이다. "아이젠슈타인 급수의 q-전개"의 (5)에서
   $$
   \begin{aligned}
   &t^4 \sum_{n=1}^{\infty} \sigma_3(n)\exp(-2\pi nt) \\
   &\quad = \frac{t^4\,\mathbf{E}_4(it) - t^4}{240}, \\
   &t^6 \sum_{n=1}^{\infty} \sigma_5(n)\exp(-2\pi nt) \\
   &\quad = \frac{t^6 - t^6\,\mathbf{E}_6(it)}{504}
   \end{aligned}
   $$
   이다. $0^+$에서 $t^4$과 $t^6$은 $0$으로, 2번에 의해 $t^4\,\mathbf{E}_4(it)$는 $1$로, $t^6\,\mathbf{E}_6(it)$는 $-1$로 수렴한다. 따라서 두 극한은 차례로 $\frac{1}{240}$과 $\frac{1}{504}$이다.

두 급수는 $t$가 $0$에 가까워지면 한없이 커지는데, 커지는 정도가 $\frac{1}{240t^4}$, $\frac{1}{504t^6}$과 같다는 뜻이다. $\mathbf{E}_6$의 계수는 음수이지만 $(-1)^{3} = -1$과 맞물려 극한은 양수이다.
:::

:::exercise[무게가 커질 때 i 와 ρ 에서의 Eₖ 의 값]
서로소인 정수의 순서쌍 $(c, d)$ 가운데 $c \ge 1$인 것 전체의 집합을 $Q_{+}$라 하자.

1. $k$가 $4$ 이상인 짝수이면
   $$
   \begin{aligned}
   &\bigl|\mathbf{E}_k(i) - (1 + i^{-k})\bigr| \\
   &\quad \le 2^{-(k-4)/2}\,K
   \end{aligned}
   $$
   임을 보여라. 여기서 $K$는 $(c, d)$에서의 값이 $|ci + d|^{-4}$인 함수의 $Q_{+}$ 위의 합이고 $k$와 관계없는 실수이다.
2. $n$이 커질 때 $\mathbf{E}_{4n}(i)$가 $2$로 수렴함을 보여라.
3. $n$이 커질 때 $\mathbf{E}_{12n}(\rho)$가 $3$으로 수렴함을 보여라. 여기서 $\rho = \exp(2\pi i/3)$이다.
:::

:::solution
[[eisenstein-series-over-coprime-pairs|서로소인 쌍 위의 아이젠슈타인 급수]]의 (3)에 의해, $k$가 $4$ 이상인 짝수이면
$$
\mathbf{E}_k(z) = 1 + \sum_{(c, d) \in Q_{+}} \frac{1}{(cz + d)^k}
$$
이다. 같은 항목의 (1)에 $k = 4$를 넣으면 $(c, d)$에서의 값이 $|cz + d|^{-4}$인 함수의 $Q_{+}$ 위의 합이 실수임을 알 수 있다.

1. $z = i$를 넣는다. $|ci + d|^2 = c^2 + d^2$이다. $(c, d) \in Q_{+}$에서 이 값이 $1$인 것은 $(1, 0)$뿐이고, 그 항은 $i^{-k}$이다. 나머지 쌍에서는 $c^2 + d^2 \ge 2$이므로
   $$
   \begin{aligned}
   &|ci + d|^{-k} \\
   &\quad = |ci + d|^{-(k-4)}\,|ci + d|^{-4} \\
   &\quad \le 2^{-(k-4)/2}\,|ci + d|^{-4}
   \end{aligned}
   $$
   이다. [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (5)의 (i)로 $(1, 0)$의 항을 떼어 내고, 나머지 합에 (3)의 (ii)를 쓰면 주장을 얻는다.
2. $k = 4n$이면 $i^{-k} = 1$이다. 1번에 의해
   $$
   |\mathbf{E}_{4n}(i) - 2| \le 2^{-(2n-2)} K
   $$
   이고 오른쪽은 $0$으로 수렴한다.
3. $\rho^2 + \rho + 1 = 0$이고 $|\rho| = 1$, $\rho + \overline{\rho} = -1$이므로([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (1))
   $$
   |c\rho + d|^2 = c^2 - cd + d^2
   $$
   이다. $4(c^2 - cd + d^2) = (2d - c)^2 + 3c^2$이고 $c \ge 1$이므로 이 정수는 자연수이다. 값이 $1$이면 $3c^2 \le 4$에서 $c = 1$이고 $(2d - 1)^2 = 1$에서 $d$는 $0$이거나 $1$이다. 곧 $(c, d) \in Q_{+}$에서 값이 $1$인 것은 $(1, 0)$과 $(1, 1)$이고, 나머지에서는 $2$ 이상이다. $k = 12n$이라 하자. $\rho^3 = 1$이므로 $\rho^{-k} = 1$이고, $\rho + 1 = -\rho^2$이므로 $(\rho + 1)^{-k} = 1$이다. 1번과 같은 어림으로, $(c, d)$에서의 값이 $|c\rho + d|^{-4}$인 함수의 $Q_{+}$ 위의 합을 $K'$으로 쓰면
   $$
   |\mathbf{E}_{12n}(\rho) - 3| \le 2^{-(6n-2)} K'
   $$
   이고 오른쪽은 $0$으로 수렴한다.

무게가 커지면 $|cz + d| > 1$인 항은 사라지고 $|cz + d| = 1$인 항만 남는다. 상수항 $1$은 $c = 0$인 쌍에서 나온 것이므로, $i$와 $\rho$에서의 극한 $2$와 $3$은 부호를 빼고 센 $|cz + d| = 1$인 쌍의 개수이다.
:::

:::exercise[T 의 등식과 S 의 등식 가운데 하나만 만족하는 함수]
$z \in \mathfrak{H}$에서의 값이
$$
\begin{aligned}
f(z) &= \mathbf{E}_4(2z), \\
h(z) &= 16\,\mathbf{E}_4(2z) + \mathbf{E}_4(z/2)
\end{aligned}
$$
인 두 함수 $f$, $h : \mathfrak{H} \to \mathbb{C}$를 생각한다.

1. $f$는 정칙함수이고 $\infty$에서 유계이며 $f(z + 1) = f(z)$이지만, $f \notin \mathbf{M}_4$임을 보여라.
2. $h$는 정칙함수이고 $\infty$에서 유계이며 $h(-1/z) = z^4 h(z)$이지만, $h \notin \mathbf{M}_4$임을 보여라.
:::

:::solution
$\mathbf{E}_4(-1/w) = w^4\,\mathbf{E}_4(w)$를 $w = \frac{z}{2}$와 $w = 2z$에 쓰면
$$
\begin{aligned}
\mathbf{E}_4\Bigl(2 \cdot \frac{-1}{z}\Bigr) &= \frac{z^4}{16}\,\mathbf{E}_4(z/2), \\
\mathbf{E}_4\Bigl(\frac{1}{2} \cdot \frac{-1}{z}\Bigr) &= 16z^4\,\mathbf{E}_4(2z)
\end{aligned}
$$
이다.

1. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (3)에 의해 $f$는 $q$-전개를 갖는다. 곧 정칙이고 $\infty$에서 유계이며 $f(z + 1) = f(z)$이다. 또 $f(\infty) = \mathbf{E}_4(\infty) = 1$이다. $f \in \mathbf{M}_4$라 하자. 그러면 $f(-1/z) = z^4 f(z)$이고, 위의 첫 등식에 의해 모든 $z$에서
   $$
   f(z) = \frac{1}{16}\,\mathbf{E}_4(z/2)
   $$
   이다. [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 $\operatorname{Im} z$가 커질 때 왼쪽은 $1$에, 오른쪽은 $\frac{1}{16}$에 한없이 가까워진다. 모순이다.
2. $\mathbf{E}_4$가 정칙이고 $\infty$에서 유계이므로 $h$도 그렇다. 위의 두 등식에서
   $$
   \begin{aligned}
   h(-1/z) &= z^4\,\mathbf{E}_4(z/2) \\
   &\quad + 16z^4\,\mathbf{E}_4(2z) \\
   &= z^4 h(z)
   \end{aligned}
   $$
   이다. $h \in \mathbf{M}_4$라 하자. 그러면 $h(z + 1) = h(z)$이고 $\mathbf{E}_4(2z + 2) = \mathbf{E}_4(2z)$이므로 모든 $z$에서 $\mathbf{E}_4\bigl(\frac{z}{2} + \frac{1}{2}\bigr) = \mathbf{E}_4\bigl(\frac{z}{2}\bigr)$이다. $w = \frac{z}{2}$로 두면 모든 $w \in \mathfrak{H}$에서 $\mathbf{E}_4\bigl(w + \frac{1}{2}\bigr) = \mathbf{E}_4(w)$이다. $\exp\bigl(2\pi i(w + \frac{1}{2})\bigr) = -\exp(2\pi i w)$이므로 왼쪽은 $q$-전개를 갖고 그 $n$번째 계수는 $\mathbf{E}_4$의 $n$번째 계수의 $(-1)^n$배이다. "주기함수의 q-전개"의 (4)에 의해 계수는 하나로 정해지므로 $n = 1$에서 $-240 = 240$이 되어 모순이다.

(M2)의 두 등식은 어느 하나가 다른 하나를 대신하지 못한다. $S$와 $T$가 함께 있어야 $SL_2(\mathbb{Z})$를 생성하기 때문에 정의에 둘 다 들어 있다.
:::
