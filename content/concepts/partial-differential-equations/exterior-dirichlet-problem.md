---
title: 바깥 문제와 용량
title_en: The Exterior Dirichlet Problem and Capacity
aliases: [바깥 디리클레 문제, 유계가 아닌 영역의 디리클레 문제, 평형 퍼텐셜, 뉴턴 용량, exterior Dirichlet problem, equilibrium potential, Newtonian capacity, electrostatic capacity]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "31B15", "31B20"]
level: grad
summary: "콤팩트 집합의 바깥에서 라플라스 방정식을 푼다. 삼차원 이상에서는 무한대에서 0 으로 가는 해가 하나 있고 유계인 해는 여럿이며, 평면에서는 유계인 해가 하나뿐이다. 경계에서 1 이고 무한대에서 0 인 해가 멀리서 작아지는 크기로 집합의 용량을 정하고, 단조성과 닮음의 법칙과 공의 값을 구한다."
requires: [compact-space, regular-boundary-point, harmonic-function-in-rn, volume-of-the-n-ball, spherical-mean-in-rn, dirichlet-problem-for-continuous-data, subharmonic-function, smooth-bump-functions, divergence-theorem-on-balls-in-rn, newtonian-potential-at-infinity, poisson-kernel-of-a-ball, weighted-means-of-superharmonic-functions, interior-estimates-for-harmonic-functions, harnack-inequality-in-rn, exterior-cone-condition]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Cylindrical and Spherical Coordinates 소절의 공 바깥의 예, laplace.tex:5452–5494; Layer Potentials 장의 무한대에서의 행동, potential.tex:294–600, 문제 (D2)의 유일성, potential.tex:615–627"
    checked: original
    note: "공 바깥의 예는 삼차원에서 축에 대칭인 경계값을 르장드르 급수로 푼다. potential.tex 는 경계가 C² 인 유계 열린집합의 바깥에서 켈빈 변환으로 무한대의 조건을 원점의 조건으로 옮긴다. n > 2 이면 0 으로 가는 것, n = 2 이면 로그보다 작은 것이 무한대에서 조화라는 것과 같다고 증명하고, 그런 해의 유일성을 얻는다. 무한대에서 조화인 함수의 지름 방향 미분계수의 크기도 어림하며(potential.tex:487–600), n > 2 일 때의 지수는 (2)의 둘째 부등식과 같다. 이 항목은 켈빈 변환 대신 뉴턴 퍼텐셜의 무한대에서의 꼴을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $K \subseteq \mathbb{R}^n$은 공집합이 아닌 [[compact-space|콤팩트]] 집합, $E = \mathbb{R}^n - K$이다. $E$는 열린집합이고 $\partial E = \partial K$이며 $E$는 연결이 아니어도 된다. $\partial K$의 모든 점이 $E$의 [[regular-boundary-point|정칙인 경계점]]이라 하자(유계가 아닌 열린집합의 뜻으로). $R_0 > 0$은 $K \subseteq B(0, R_0)$인 수이고, $g : \partial K \to \mathbb{R}$는 연속이며 $\beta = \max_{\partial K}|g|$이다. $\overline{E} = E \cup \partial K$에서 연속이고 $E$에서 [[harmonic-function-in-rn|조화]]이며 $\partial K$에서 $g$와 같은 함수 $u : \overline{E} \to \mathbb{R}$를 경계값이 $g$인 **바깥 문제**(exterior problem)의 해라 한다. $\kappa_n$은 [[volume-of-the-n-ball|반지름이 1 인 공의 부피]], $\mathsf{m}$은 [[spherical-mean-in-rn|구면 위의 평균]]이다.

(1)–(4)에서 $n \ge 3$이다.

1. (**존재와 유일성**) $\lVert x \rVert \to \infty$일 때 $u(x) \to 0$인 바깥 문제의 해 $u$가 정확히 하나 있다.
2. (크기) (1)의 $u$는 $\lVert x \rVert \ge R_0$에서
   $$
   |u(x)| \le \beta\Bigl(\frac{R_0}{\lVert x \rVert}\Bigr)^{n-2}
   $$
   이고, $\lVert x \rVert \ge 2R_0$에서
   $$
   \lVert \operatorname{grad} u(x) \rVert \le \frac{2^{n-1}n\beta R_0^{n-2}}{\lVert x \rVert^{n-1}}
   $$
   이다.
3. (**용량**) (1)의 $u$에 대하여 극한
   $$
   \Lambda(u) = \lim_{\lVert x \rVert \to \infty}\lVert x \rVert^{n-2}u(x)
   $$
   가 있고, $R > R_0$인 모든 $R$에서
   $$
   \begin{aligned}
   &-n\kappa_nR^{n-1}\,\mathsf{m}\bigl(\langle \operatorname{grad} u(R\omega), \omega \rangle\bigr) \\
   &\quad = (n-2)n\kappa_n\Lambda(u)
   \end{aligned}
   $$
   이다. 왼쪽은 반지름이 $R$인 구면을 나가는 $-\operatorname{grad} u$의 유량이다. $g = 1$일 때의 $u$를 $u_K$로 쓰고 $K$의 **평형 퍼텐셜**(equilibrium potential)이라 하며
   $$
   \mathfrak{c}(K) = (n-2)n\kappa_n\Lambda(u_K)
   $$
   를 $K$의 **용량**(capacity)이라 한다. 유계인 영역 안에서 에너지로 정하는 용량과는 다른 수이다.
   - (i) $\overline{E}$에서 $0 \le u_K \le 1$이고 $0 < \mathfrak{c}(K) \le (n-2)n\kappa_nR_0^{n-2}$이다.
   - (ii) $K'$도 $K$와 같은 가정을 만족하고 $K \subseteq K'$이면 $\mathfrak{c}(K) \le \mathfrak{c}(K')$이다.
   - (iii) $\lambda > 0$, $b \in \mathbb{R}^n$이면 $\mathfrak{c}(\lambda K + b) = \lambda^{n-2}\mathfrak{c}(K)$이다.
   - (iv) $R > 0$이면 $\mathfrak{c}(C(p, R)) = (n-2)n\kappa_nR^{n-2}$이다. $n = 3$이면 $4\pi R$이다.
4. (**유계인 해 전체**) $u$가 (1)의 해라 하자. 경계값이 $g$이고 유계인 바깥 문제의 해는 정확히 실수 $c$에 대한
   $$
   u + c(1 - u_K)
   $$
   이고, 이 함수는 $\lVert x \rVert \to \infty$일 때 $c$로 간다.
5. (**평면**) $n = 2$이면 유계인 바깥 문제의 해가 정확히 하나 있고, 그 해는 $\lVert x \rVert \to \infty$일 때 극한을 가진다. $g = 1$이면 그 해는 상수 $1$이다. 무한대에서의 값을 따로 정할 수는 없다.
:::

:::english
Let $n \ge 2$, $K \subseteq \mathbb{R}^n$ nonempty and compact, $E = \mathbb{R}^n - K$, and suppose every point of $\partial K = \partial E$ is a regular boundary point of $E$. Let $K \subseteq B(0, R_0)$, $g$ continuous on $\partial K$, $\beta = \max|g|$. A solution of the **exterior problem** is a function continuous on $\overline{E}$, harmonic in $E$ and equal to $g$ on $\partial K$. In (1)–(4), $n \ge 3$.

1. There is exactly one solution $u$ with $u(x) \to 0$ as $\lVert x \rVert \to \infty$.
2. $|u(x)| \le \beta(R_0/\lVert x \rVert)^{n-2}$ for $\lVert x \rVert \ge R_0$, and $\lVert \operatorname{grad} u(x) \rVert \le 2^{n-1}n\beta R_0^{n-2}\lVert x \rVert^{1-n}$ for $\lVert x \rVert \ge 2R_0$.
3. (Capacity) The limit $\Lambda(u) = \lim\lVert x \rVert^{n-2}u(x)$ exists, and for every $R > R_0$ the outward flux of $-\operatorname{grad} u$ through the sphere of radius $R$ is $(n-2)n\kappa_n\Lambda(u)$. Let $u_K$ be the solution for $g = 1$, the **equilibrium potential**, and call $\mathfrak{c}(K) = (n-2)n\kappa_n\Lambda(u_K)$ the **capacity** of $K$.
   - (i) $0 \le u_K \le 1$ and $0 < \mathfrak{c}(K) \le (n-2)n\kappa_nR_0^{n-2}$.
   - (ii) $K \subseteq K'$ implies $\mathfrak{c}(K) \le \mathfrak{c}(K')$ if $K'$ satisfies the same assumptions.
   - (iii) $\mathfrak{c}(\lambda K + b) = \lambda^{n-2}\mathfrak{c}(K)$ for $\lambda > 0$.
   - (iv) $\mathfrak{c}(C(p, R)) = (n-2)n\kappa_nR^{n-2}$, which is $4\pi R$ for $n = 3$.
4. (All bounded solutions) The bounded solutions with boundary values $g$ are exactly $u + c(1 - u_K)$, $c$ real, and this function tends to $c$ at infinity.
5. (The plane) If $n = 2$, there is exactly one bounded solution, and it has a limit at infinity. For $g = 1$ it is the constant $1$. The value at infinity cannot be prescribed.
:::

## 직관

뜨거운 물체가 넓은 공간에 놓여 있습니다. 물체 표면의 온도를 정하면 둘레의 정상 상태의 온도가 정해질까요? 공간이 끝이 없으므로 "아주 먼 곳의 온도"도 자료의 하나일 것 같습니다. 삼차원에서는 정말 그렇습니다. 물체의 온도와 먼 곳의 온도를 따로 정할 수 있고, 먼 곳을 $0$으로 정하면 해가 하나입니다.

평면에서는 다릅니다. 물체에서 나온 열이 퍼져 나갈 자리가 모자라서, 먼 곳의 온도를 다르게 유지하려면 온도가 거리의 로그로 커지거나 작아져야 합니다. 온도가 유계이기를 요구하면 나가는 열이 없어야 하고, 그러면 먼 곳의 온도는 물체의 표면 온도가 정합니다. 이 차이는 기본해에서 나옵니다. $\lVert x \rVert^{2-n}$은 무한대에서 $0$으로 가지만 로그는 그렇지 않습니다.

삼차원에서 물체를 온도 $1$로 유지할 때 나가는 열의 양이 용량입니다. 물체가 크면 커지고, 길이를 $\lambda$배 하면 부피처럼 $\lambda^3$배가 아니라 $\lambda$배가 됩니다. 물체 속에 밖과 이어지지 않은 빈 곳이 있어도 용량은 그대로입니다. 그 빈 곳의 온도는 $1$이 되어 열이 흐르지 않고, 먼 곳으로 나가는 열은 바깥쪽 표면만 보기 때문입니다.

## 증명

:::idea
$E$를 큰 공으로 잘라 유계인 영역의 해를 만들고 공을 키웁니다. 삼차원 이상에서는 $\lVert x \rVert^{2-n}$의 배수가 해를 눌러 주어 두 해의 차가 고르게 작아집니다. 평면에서는 누를 함수가 없으므로 $0$ 이상인 경계값에서 해가 늘어난다는 것과 하르나크 부등식을 씁니다. 무한대에서의 꼴은 물체의 둘레를 잘라 낸 함수가 전체 공간의 뉴턴 퍼텐셜이라는 것에서 나옵니다.
:::

:::hint
$E \cap B(0, N)$에서 물체의 표면에서 $g$이고 큰 구면에서 $0$인 해를 $u_N$이라 하세요. 반지름이 $N$인 구면에서 $|u_M|$($M > N$)은 얼마 이하인가요?
:::

:::hint
$\chi$가 $K$의 둘레에서 $0$이고 먼 곳에서 $1$인 매끄러운 함수이면 $\chi u$는 $\mathbb{R}^n$ 전체의 매끄러운 함수이고 그 라플라시안은 유계인 곳에만 있습니다.
:::

:::hint
평면에서 경계값이 $0$인 유계인 해 $D$의 구면 평균은 반지름에 따라 어떻게 바뀌나요? $D$의 상한과 견주어 보세요.
:::

:::proof
$N > R_0$인 $N$에 대하여 $E_N = E \cap B(0, N)$, $S_N = \{x : \lVert x \rVert = N\}$으로 쓴다. $\partial E_N = \partial K \cup S_N$이다. $\partial K$의 점의 둘레에서 $E_N$은 $E$와 같고 $S_N$의 점의 둘레에서는 $B(0, N)$과 같으므로, [[regular-boundary-point|장벽과 정칙인 경계점]]의 (3)과 (4)에 의해 $E_N$의 모든 경계점은 정칙이다. 그래서 $\partial K$와 $S_N$에 저마다 연속인 경계값을 주면 [[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (1)에 의해 $E_N$에서 고전적 해가 있고, 하나뿐이다. $E_N$에서의 비교는 [[subharmonic-function|버금조화함수]]의 (1)이다.

**자르고 전체 공간으로 옮기기.** $E$의 함수 $v$가 $\lVert x \rVert > R_0$에서 조화이고 $R_0 < r_1 < r_2$라 하자. [[smooth-bump-functions|매끄러운 범프 함수]]의 (2)에 의해 $C(0, r_1)$에서 $0$이고 $B(0, r_2)$ 밖에서 $1$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$이 있다. $C(0, r_1)$에서 $0$으로 두면 $V = \chi v$는 $\mathbb{R}^n$에서 매끄럽고, $F = \operatorname{lap} V$는 매끄러우며 $C(0, r_2)$ 밖에서 $0$이다. $\lVert x \rVert \ge r_2$에서 $V = v$이다. $Q = \int_{\mathbb{R}^n}F$라 하자. [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해 $R \ge r_2$이면
$$
\begin{aligned}
&n\kappa_nR^{n-1}\,\mathsf{m}\bigl(\langle \operatorname{grad} v(R\omega), \omega \rangle\bigr) \\
&\quad = Q \qquad (\mathrm{F})
\end{aligned}
$$
이다. 또 [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (1)과 (2)에 의해 $\operatorname{lap}\operatorname{New} F = F$이고, 실수 $A$가 있어 $\lVert x \rVert$가 크면 기본해 $\mathfrak{v}$에 대하여
$$
\begin{aligned}
&|\operatorname{New} F(x) - Q\,\mathfrak{v}(x)| \\
&\quad \le A\lVert x \rVert^{1-n} \qquad (\mathrm{N})
\end{aligned}
$$
이다.

**(1)의 유일성.** 두 해의 차 $D$는 $\partial K$에서 $0$이고 무한대에서 $0$으로 간다. $\varepsilon > 0$이면 $N$이 클 때 $S_N$에서 $|D| \le \varepsilon$이므로 $E_N$에서 $|D| \le \varepsilon$이다. $N$을 키우면 $E$에서 $|D| \le \varepsilon$이고 $\varepsilon$이 임의이므로 $D = 0$이다.

**(1)의 존재와 (2).** 자연수 $N > R_0$마다 $\partial K$에서 $g$이고 $S_N$에서 $0$인 $E_N$의 고전적 해를 $u_N$이라 하자. 해가 하나뿐이므로 고르는 일은 없다. $|u_N| \le \beta$이다. 함수 $H(x) = \beta(R_0/\lVert x \rVert)^{n-2}$은 원점 밖에서 조화이고, 반지름이 $R_0$인 구면에서 $|u_N| \le \beta = H$, $S_N$에서 $u_N = 0 \le H$이므로 $R_0 \le \lVert x \rVert \le N$에서 $|u_N| \le H$이다.

$M > N$이면 $u_M - u_N$은 $E_N$에서 조화이고 $\partial K$에서 $0$, $S_N$에서 크기가 $\beta(R_0/N)^{n-2}$ 이하이다. 따라서 $\overline{E_N}$에서
$$
|u_M - u_N| \le \beta\Bigl(\frac{R_0}{N}\Bigr)^{n-2}
$$
이다. $n \ge 3$이므로 오른쪽은 $N \to \infty$일 때 $0$으로 간다. $\overline{E}$의 점마다 $(u_N)$은 코시열이고, 그 극한을 $u$라 하면 $\overline{E_N}$마다 수렴이 고르다. 그래서 $u$는 $\overline{E}$에서 연속이고 $\partial K$에서 $g$이며, [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (5)에 의해 $E$에서 조화이다. $\lVert x \rVert \ge R_0$에서 $|u| \le H$이므로 무한대에서 $0$으로 가고, (2)의 첫 부등식도 얻었다.

$\lVert x \rVert \ge 2R_0$이고 $r = \frac{1}{2}\lVert x \rVert$이라 하자. $C(x, r)$의 점은 노름이 $r \ge R_0$ 이상이므로 거기서 $|u| \le \beta(R_0/r)^{n-2}$이다. 공의 푸아송 핵의 (3)에 의해
$$
\begin{aligned}
\lVert \operatorname{grad} u(x) \rVert &\le \frac{n}{r}\,\beta\Bigl(\frac{R_0}{r}\Bigr)^{n-2} \\
&= \frac{2^{n-1}n\beta R_0^{n-2}}{\lVert x \rVert^{n-1}}
\end{aligned}
$$
이다. $C(x, r)$가 $K$와 만나지 않는 것은 $K \subseteq B(0, R_0)$이기 때문이다.

**(3)의 극한과 유량.** $v = u$로 자른다. $V$는 무한대에서 $0$으로 가고 $\operatorname{lap} V = F$이므로 무한대에서의 뉴턴 퍼텐셜의 (2)의 (i)에 의해 $V = \operatorname{New} F$이다. (N)에 $\mathfrak{v}(x) = -\frac{1}{(n-2)n\kappa_n}\lVert x \rVert^{2-n}$을 넣고 $\lVert x \rVert^{n-2}$을 곱하면
$$
\Lambda(u) = -\frac{Q}{(n-2)n\kappa_n}
$$
가 극한이다. 이 식에 의해 $Q$는 $r_1$, $r_2$, $\chi$에 따르지 않는다. $R > R_0$이 주어지면 $R_0 < r_1 < r_2 \le R$로 잡아 (F)를 쓰고, 부호를 바꾸면 유량의 식이다.

**(3)의 (i)과 (iv).** 비교에 의해 $E_N$의 해는 $0$과 $1$ 사이에 있으므로 극한 $u_K$도 그렇다. (2)의 $\beta = 1$에서 $\Lambda(u_K) \le R_0^{n-2}$이다. $\mathfrak{c}(K) > 0$을 보이자. $G = \{x : \lVert x \rVert > R_0\}$은 연결이므로 $E$의 한 연결 성분 $E_\infty$에 포함된다. $E_\infty \ne \mathbb{R}^n$이므로 $E_\infty$에는 경계점이 있고 그것은 $\partial K$에 든다. 그 점에서 $u_K = 1$이므로 $u_K$는 $E_\infty$에서 상수 $0$이 아니다. 강한 최소 원리([[weighted-means-of-superharmonic-functions|무게를 준 평균과 강한 최소 원리]]의 (3))에 의해 $E_\infty$에서 $u_K > 0$이다. $R_1 > R_0$을 잡고 $S_{R_1}$에서의 최솟값을 $m > 0$이라 하자. $\lVert x \rVert \ge R_1$에서 $u_K(x) - m(R_1/\lVert x \rVert)^{n-2}$은 $S_{R_1}$에서 $0$ 이상이고 무한대에서 $0$으로 가는 조화함수이므로 유일성의 증명에서처럼 $0$ 이상이다. 따라서 $\Lambda(u_K) \ge mR_1^{n-2} > 0$이다.

$K = C(0, R)$이면 $u_K(x) = (R/\lVert x \rVert)^{n-2}$이 (1)의 조건을 만족하므로 $\Lambda(u_K) = R^{n-2}$이다. 중심이 $p$인 경우는 (iii)에서 나온다.

**(3)의 (ii)와 (iii).** $K \subseteq K'$이면 $\mathbb{R}^n - K' \subseteq E$이고, $\partial K'$에서 $u_K \le 1 = u_{K'}$이며 둘 다 무한대에서 $0$으로 간다. 유일성의 증명에서처럼 큰 공으로 자르고 비교하면 $K'$의 바깥에서 $u_K \le u_{K'}$이고, $\lVert x \rVert^{n-2}$을 곱해 극한을 잡는다.

$K^* = \lambda K + b$의 바깥에서 $x$의 값이 $u_K((x - b)/\lambda)$인 함수는 조화이고([[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)) 경계에서 $1$, 무한대에서 $0$이다. 정칙성도 닮음변환으로 장벽을 옮기면 된다. 그러므로 이 함수가 $u_{K^*}$이고, $\lVert x \rVert/\lVert x - b \rVert \to 1$이므로
$$
\begin{aligned}
\Lambda(u_{K^*}) &= \lim_{\lVert x \rVert \to \infty}\Bigl(\frac{\lVert x \rVert}{\lVert x - b \rVert}\Bigr)^{n-2} \\
&\qquad \cdot \lambda^{n-2}\Lambda(u_K) \\
&= \lambda^{n-2}\Lambda(u_K)
\end{aligned}
$$
이다.

**(4).** $1 - u_K$는 유계이고 조화이며 $\partial K$에서 $0$, 무한대에서 $1$로 가므로 $u + c(1 - u_K)$는 유계인 해이고 $c$로 간다. 거꾸로 $v$가 유계인 해라 하고 자르자. $V - \operatorname{New} F$는 $\mathbb{R}^n$에서 조화이고, $n \ge 3$이면 (N)에 의해 $\operatorname{New} F$가 무한대에서 $0$으로 가므로 유계이다. [[interior-estimates-for-harmonic-functions|조화함수의 안쪽 어림]]의 (5)에 의해 이것은 어떤 상수 $c$이다. 따라서 $v(x) \to c$이고, $v - c(1 - u_K)$는 경계값이 $g$이며 무한대에서 $0$으로 가는 해이므로 (1)에 의해 $u$이다.

**(5)의 무한대에서의 극한.** $n = 2$이고 $v$가 유계인 바깥 문제의 해라 하고 자르자. (N)에 의해 $|\operatorname{New} F(x)|$는 무한대에서 로그의 크기이므로 $V - \operatorname{New} F$는 어떤 $A'$에서 $A'(1 + \lVert x \rVert^{1/2})$ 이하의 크기를 가지는 $\mathbb{R}^2$의 조화함수이다. 무한대에서의 뉴턴 퍼텐셜의 (4)에 의해 차수가 $\frac{1}{2}$을 넘지 않는 다항식, 곧 상수 $c$이다. $V$가 유계이므로 (N)에서 $Q = 0$이고, 따라서 $v(x) \to c$이다.

**(5)의 유일성.** 두 유계인 해의 차를 $D$라 하면 $\partial K$에서 $D = 0$이고 $D(x) \to c$인 실수 $c$가 있다. $-D$로 바꾸어 $c \ge 0$이라 해도 된다. $\varepsilon > 0$이면 큰 $N$에서 $S_N$에서 $D \le c + \varepsilon$이므로 $E_N$에서 $D \le c + \varepsilon$이고, 따라서 $E$에서 $D \le c$이다.

앞 문단에서 $Q = 0$이고 $r_2 > R_0$은 임의로 작게 잡을 수 있으므로, $R > R_0$에서 (F)와 공 위의 발산 정리와 구면 평균의 도함수의 (2)의 계산에 의해 $R$의 함수 $\mathsf{m}(D(R\omega))$의 도함수는 $0$이다. 이 평균은 상수이고 $R \to \infty$일 때 $c$로 가므로 $c$이다. $c - D \ge 0$의 평균이 $0$이므로 $\lVert x \rVert > R_0$에서 $D = c$이다. 이 점들이 드는 $E$의 연결 성분 $E_\infty$에서 $D$는 최댓값 $c$를 안에서 가지므로 강한 최대 원리(버금조화함수의 (1)의 (iv))에 의해 상수 $c$이다. $E_\infty$의 경계점은 $\partial K$에 들고 거기서 $D = 0$이므로 $c = 0$이다. 그러면 $D \le 0$이고, $-D$에도 같은 것을 쓰면 $D = 0$이다.

**(5)의 존재.** $g$에 상수를 더해 $g \ge 0$이라 해도 된다. $\gamma = \max g$라 하고, 자연수 $N > R_0$마다 $\partial K$에서 $g$이고 $S_N$에서 $0$인 $E_N$의 해를 $u_N$이라 하자. 비교에 의해 $0 \le u_N \le \gamma$이고, $S_N$에서 $u_{N+1} \ge 0 = u_N$이므로 $E_N$에서 $u_N \le u_{N+1}$이다. $u(x) = \sup_Nu_N(x)$로 두자. $E$에 포함되는 닫힌 공의 내부 $B$에서, $N$이 큰 $u_N$들은 둘 가운데 하나가 다른 것보다 크거나 같은 조화함수의 족이므로 [[harnack-inequality-in-rn|ℝⁿ 의 하르나크 부등식]]의 (4)에 의해 $u$는 $B$에서 조화이다. 따라서 $u$는 $E$에서 조화이고 $0 \le u \le \gamma$이다.

경계값을 보자. $N$을 하나 고정하고 $\partial K$에서 $g$이고 $S_N$에서 $\gamma$인 $E_N$의 해를 $\tilde{u}$라 하자. $M \ge N$이면 $S_N$에서 $u_M \le \gamma = \tilde{u}$이므로 $E_N$에서 $u_M \le \tilde{u}$이다. 그래서 $E_N$에서
$$
u_N \le u \le \tilde{u}
$$
이고, $x \to p \in \partial K$일 때 양쪽이 $g(p)$로 간다. $\partial K$에서 $u = g$로 두면 $u$는 유계인 바깥 문제의 해이다. $g = 1$이면 상수 $1$이 유계인 해이므로 유일성에 의해 그것이 해이다.
:::

## 예시와 반례

:::example[단위구면에서 경계값이 x₁ 일 때]
$K = C(0, 1)$, $g(x) = x_1$이라 합시다. $n \ge 2$에서
$$
u(x) = \frac{x_1}{\lVert x \rVert^n}
$$
은 기본해의 편도함수의 상수배이므로 원점 밖에서 조화이고, 단위구면에서 $x_1$이며 무한대에서 $0$으로 갑니다. $n \ge 3$이면 (1)의 해이고 $n = 2$이면 (5)의 해입니다. $\lVert x \rVert^{n-2}u(x) \to 0$이므로 $\Lambda(u) = 0$입니다. 구면의 절반에서는 열이 나가고 나머지 절반에서는 같은 양이 들어와서, 전체 유량이 $0$입니다.

$n = 3$에서 유계인 해 전체는 (4)에 의해 $\dfrac{x_1}{\lVert x \rVert^3} + c\Bigl(1 - \dfrac{1}{\lVert x \rVert}\Bigr)$입니다.
:::

:::example[속이 빈 공과 정육면체의 용량]
$n = 3$이라 합시다. $K = \{x : 1 \le \lVert x \rVert \le 2\}$의 바깥 $E$는 연결 성분이 둘입니다. 안쪽 $B(0, 1)$에서 $u_K = 1$이고 바깥쪽에서 $u_K = 2/\lVert x \rVert$이므로 $\mathfrak{c}(K) = 8\pi$이고, 속이 찬 공 $C(0, 2)$의 용량과 같습니다.

한 변의 길이가 $1$인 닫힌 정육면체 $K$의 용량을 식으로 적는 방법은 여기에 없지만 (ii)와 (iv)로 누를 수 있습니다. $K$는 반지름이 $\frac{1}{2}$인 공을 품고 반지름이 $\frac{\sqrt{3}}{2}$인 공에 들어가므로
$$
2\pi \le \mathfrak{c}(K) \le 2\sqrt{3}\,\pi \approx 10.9
$$
입니다. $E$의 경계점이 모두 정칙이라는 것은 여집합 $K$가 내부가 공집합이 아닌 볼록집합이므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)에서 나옵니다.
:::

:::counterexample[한 점의 바깥]
$n = 3$이고 $K = \{0\}$이면 $0$은 $E$의 고립된 경계점이라 정칙이 아니고, (1)의 결론도 무너집니다. $u(0) = 1$이고 무한대에서 $0$으로 가는 해가 있다고 합시다. $u$는 유계입니다. $\varepsilon > 0$이라 하고 $\pm u$와 $\varepsilon/\lVert x \rVert$를 아주 작은 구면과 반지름이 $N$인 구면 사이에서 견주면
$$
|u(x)| \le \frac{\varepsilon}{\lVert x \rVert} + \max_{\lVert y \rVert = N}|u(y)|
$$
입니다. $N \to \infty$, $\varepsilon \to 0$으로 보내면 원점 밖에서 $u = 0$이고 $0$에서 연속이 아닙니다.
:::

## 확인 질문

:::check[$n = 3$ 에서 반지름이 $R$ 인 공의 표면을 온도 $T$ 로, 무한대를 온도 $T_\infty$ 로 유지하면 온도와 공에서 나가는 열은 얼마인가요?]
(4)에서 $g = T$, $c = T_\infty$이므로 온도는 $T_\infty + (T - T_\infty)\dfrac{R}{\lVert x \rVert}$입니다. 열전도율이 $1$이면 나가는 열은 $(T - T_\infty)\mathfrak{c}(K) = 4\pi R(T - T_\infty)$입니다. 표면의 넓이가 아니라 반지름에 비례합니다.
:::

:::check[평면에서 단위원 위의 값이 $1$ 이고 무한대에서 $0$ 으로 가는 해가 있을까요?]
없습니다. $0$으로 가는 해는 유계이므로 (5)에 의해 상수 $1$이어야 하는데, 상수 $1$은 $0$으로 가지 않습니다. 유계라는 조건을 빼면 $1 + c\ln\lVert x \rVert$가 모두 경계값이 $1$인 해이지만 $c \ne 0$이면 무한대에서 발산합니다.
:::
