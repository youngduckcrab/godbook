---
title: 도약법의 이산 에너지
title_en: Discrete Energy of the Leapfrog Scheme
aliases: [이산 에너지, 도약법의 에너지 보존, 격자 에너지, discrete energy, discrete wave energy, energy conservation of the leapfrog scheme]
kind: theorem
field: numerical-analysis
msc: ["65M06", "65M12"]
level: grad
summary: "도약법의 이어진 두 시각의 값으로 이산 에너지를 정하고, 외력이 없으면 시각에 따라 변하지 않는다는 것을 보인다. 쿠란트 수가 1 보다 작으면 이 에너지가 속도와 기울기의 크기를 막으므로 수치해가 커지지 않는다. r = 1 이면 그 어림의 상수가 격자를 잘게 할수록 나빠진다는 것도 보인다."
requires: [leapfrog-scheme, norm-in-inner-product-space, inner-product-space, triangle-inequality-for-norm, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.1.4–2.1.5절, 식 (2.13)–(2.14), p.114–116"
    checked: original
    note: "차분식과 첫 걸음의 출처이다. 진술의 틀은 파동방정식의 에너지에서 미분을 차분으로 바꾼 것이고, 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$U^0, U^1, U^2, \dots$는 처음 모양 $f$, 처음 속도 $g$, 외력 $H$에서 시작하는 [[leapfrog-scheme|도약법]]의 격자열이고, $c$, $\ell$, $N$, $h$, $k$, $r$, $F$, $G$, $H^j$, $\delta^2$, $\mathsf{D}$와 내적, 노름은 그 항목의 것이다. $j \ge 0$에서
$$
\begin{aligned}
d^j &= \frac{1}{k}(U^{j+1} - U^j), \\
\overline{U}^j &= \frac{1}{2}(U^{j+1} + U^j), \\
E_j &= \frac{1}{2}\lVert d^j \rVert_h^2 \\
&\quad + \frac{c^2}{2}\langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}}
\end{aligned}
$$
로 두고 $E_j$를 시각 $t_j$와 $t_{j+1}$ 사이의 **이산 에너지**(discrete energy)라 한다.

1. (**보존**) $j \ge 1$이면
   $$
   E_j - E_{j-1} = \frac{k}{2}\langle H^j, d^j + d^{j-1} \rangle_h
   $$
   이다. 따라서 $H = 0$이면 모든 $j \ge 0$에서 $E_j = E_0$이다.
2. (양의 부분) 모든 $j \ge 0$에서
   $$
   \begin{aligned}
   E_j &= \frac{1}{2}\lVert d^j \rVert_h^2 - \frac{r^2h^2}{8}\lVert \mathsf{D}d^j \rVert_{\mathsf{D}}^2 \\
   &\quad + \frac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   E_j &\ge \frac{1}{2}\Bigl( 1 - r^2\bigl( \cos\tfrac{\pi}{2N} \bigr)^2 \Bigr)\lVert d^j \rVert_h^2 \\
   &\quad + \frac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2
   \end{aligned}
   $$
   이다.
3. (**$r < 1$일 때의 어림**) $r < 1$이면 모든 $j \ge 0$에서 $E_j \ge 0$이고
   $$
   \lVert d^j \rVert_h \le \sqrt{\frac{2E_j}{1 - r^2}}
   $$
   이며, $U$가 $U^j$와 $U^{j+1}$ 가운데 어느 것이든
   $$
   \begin{aligned}
   &\lVert \mathsf{D}U \rVert_{\mathsf{D}} \\
   &\quad \le \frac{\sqrt{2E_j}}{c}\Bigl( 1 + \frac{r}{\sqrt{1 - r^2}} \Bigr), \\
   &|U|_\infty \le \frac{\sqrt{\ell}}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}
   \end{aligned}
   $$
   이다. $H$가 $0$이 아니어도 된다. $r$이 무엇이든 $H^0 = 0$이면
   $$
   \begin{aligned}
   E_0 &= \frac{1}{2}\lVert G \rVert_h^2 + \frac{c^2}{2}\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2 \\
   &\quad - \frac{r^2c^2}{8h^2}\lVert \delta^2F \rVert_h^2
   \end{aligned}
   $$
   이다. 따라서 $r < 1$이고 $H = 0$이면 모든 $j$에서 $E_j \le \tfrac{1}{2}\lVert G \rVert_h^2 + \tfrac{c^2}{2}\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2$이다.
4. ($r = 1$에서는 한결같지 않다) $r = 1$이고 $H = 0$이라 하자. $s^{N-1}$이 도약법 항목의 사인 벡터이고
   $$
   \begin{aligned}
   F &= s^{N-1}, \\
   G &= -\frac{2}{k}\bigl( \sin\tfrac{\pi}{2N} \bigr)^2s^{N-1}
   \end{aligned}
   $$
   이면 $U^1 = -U^0$이고
   $$
   E_0 = \frac{1}{2}\bigl( \sin\tfrac{\pi}{2N} \bigr)^2\lVert d^0 \rVert_h^2 > 0
   $$
   이다. 따라서 $r = 1$일 때 모든 $N$과 모든 처음 값에서 $\lVert d^0 \rVert_h^2 \le CE_0$인 수 $C$는 없다.
:::

:::english
Let $U^0, U^1, U^2, \dots$ be the grid sequences of the leapfrog scheme with initial shape $f$, initial velocity $g$ and external force $H$; the symbols $c, \ell, N, h, k, r, F, G, H^j, \delta^2, \mathsf{D}$, the inner products and the norms are those of that item. For $j \ge 0$ put
$$
\begin{aligned}
d^j &= \frac{1}{k}(U^{j+1} - U^j), \\
\overline{U}^j &= \frac{1}{2}(U^{j+1} + U^j), \\
E_j &= \frac{1}{2}\lVert d^j \rVert_h^2 \\
&\quad + \frac{c^2}{2}\langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}}
\end{aligned}
$$
and call $E_j$ the **discrete energy** between the times $t_j$ and $t_{j+1}$.

1. (**Conservation**) For $j \ge 1$ we have $E_j - E_{j-1} = \tfrac{k}{2}\langle H^j, d^j + d^{j-1} \rangle_h$. Hence, if $H = 0$, then $E_j = E_0$ for all $j \ge 0$.
2. (The positive part) For all $j \ge 0$
   $$
   \begin{aligned}
   E_j &= \frac{1}{2}\lVert d^j \rVert_h^2 - \frac{r^2h^2}{8}\lVert \mathsf{D}d^j \rVert_{\mathsf{D}}^2 \\
   &\quad + \frac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   E_j &\ge \frac{1}{2}\Bigl( 1 - r^2\bigl( \cos\tfrac{\pi}{2N} \bigr)^2 \Bigr)\lVert d^j \rVert_h^2 \\
   &\quad + \frac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2.
   \end{aligned}
   $$
3. (**Estimates for $r < 1$**) If $r < 1$, then for all $j \ge 0$ we have $E_j \ge 0$ and $\lVert d^j \rVert_h \le \sqrt{2E_j/(1 - r^2)}$, and if $U$ is either of $U^j$ and $U^{j+1}$, then
   $$
   \begin{aligned}
   &\lVert \mathsf{D}U \rVert_{\mathsf{D}} \\
   &\quad \le \frac{\sqrt{2E_j}}{c}\Bigl( 1 + \frac{r}{\sqrt{1 - r^2}} \Bigr), \\
   &|U|_\infty \le \frac{\sqrt{\ell}}{2}\lVert \mathsf{D}U \rVert_{\mathsf{D}}.
   \end{aligned}
   $$
   Here $H$ need not be $0$. For any $r$, if $H^0 = 0$, then $E_0 = \tfrac{1}{2}\lVert G \rVert_h^2 + \tfrac{c^2}{2}\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2 - \tfrac{r^2c^2}{8h^2}\lVert \delta^2F \rVert_h^2$. Hence, if $r < 1$ and $H = 0$, then $E_j \le \tfrac{1}{2}\lVert G \rVert_h^2 + \tfrac{c^2}{2}\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2$ for all $j$.
4. (Not uniform for $r = 1$) Let $r = 1$ and $H = 0$. If $s^{N-1}$ is the sine vector of the leapfrog item and $F = s^{N-1}$, $G = -\tfrac{2}{k}\bigl( \sin\tfrac{\pi}{2N} \bigr)^2s^{N-1}$, then $U^1 = -U^0$ and $E_0 = \tfrac{1}{2}\bigl( \sin\tfrac{\pi}{2N} \bigr)^2\lVert d^0 \rVert_h^2 > 0$. Hence for $r = 1$ there is no number $C$ with $\lVert d^0 \rVert_h^2 \le CE_0$ for all $N$ and all initial data.
:::

## 직관

[[energy-of-the-wave-equation|파동방정식의 에너지]]는 속도의 제곱과 기울기의 제곱을 더해 적분한 것입니다. 격자에서는 속도 $d^j$가 두 시각 $t_j$, $t_{j+1}$의 사이에서 정해집니다. 그래서 기울기 쪽도 두 시각의 기울기를 곱한 것으로 잡아야 셈이 맞아떨어집니다.

대가가 있습니다. 서로 다른 시각의 기울기의 곱은 음수일 수 있으므로 $E_j$가 음수가 아니라는 것이 저절로 나오지 않습니다. (2)는 그 곱을 가운데 시각의 기울기의 제곱에서 $\mathsf{D}d^j$의 제곱을 뺀 것으로 고쳐 씁니다. 빼는 양은 $r$이 작을수록 작고, $r \le 1$이면 속도의 제곱을 넘지 않습니다.

$r = 1$이고 $N$이 크면, 이웃한 구슬이 서로 반대로 움직이는 가장 잔 떨림에서 두 양이 거의 상쇄됩니다. 그래서 $E_j$가 작아도 $d^j$는 클 수 있습니다.

## 증명

:::idea
연속한 때에는 방정식에 $\partial_tu$를 곱해 적분합니다. 여기서는 도약법의 식에 $U^{j+1} - U^{j-1}$을 곱해 더합니다.
:::

:::hint
$U^{j+1} - 2U^j + U^{j-1} = k(d^j - d^{j-1})$이고 $U^{j+1} - U^{j-1} = k(d^j + d^{j-1})$입니다.
:::

:::hint
(2)에서는 $U^{j+1} = \overline{U}^j + \tfrac{k}{2}d^j$, $U^j = \overline{U}^j - \tfrac{k}{2}d^j$로 씁니다.
:::

:::proof
$r^2h^2 = c^2k^2$이다. 도약법 항목의 (5)의 (i)을 부분합 공식이라 부른다.

**(1).** 도약법의 식
$$
\begin{aligned}
&U^{j+1} - 2U^j + U^{j-1} \\
&\quad = r^2\delta^2U^j + k^2H^j
\end{aligned}
$$
의 양쪽과 $U^{j+1} - U^{j-1} = k(d^j + d^{j-1})$의 내적을 잡는다. 왼쪽은
$$
\begin{aligned}
&k^2\langle d^j - d^{j-1}, d^j + d^{j-1} \rangle_h \\
&\quad = k^2\bigl( \lVert d^j \rVert_h^2 - \lVert d^{j-1} \rVert_h^2 \bigr)
\end{aligned}
$$
이다. 오른쪽의 첫 항은 부분합 공식에 의해
$$
\begin{aligned}
&-c^2k^2\bigl( \langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}} \\
&\qquad - \langle \mathsf{D}U^j, \mathsf{D}U^{j-1} \rangle_{\mathsf{D}} \bigr)
\end{aligned}
$$
이고 둘째 항은 $k^3\langle H^j, d^j + d^{j-1} \rangle_h$이다. 첫 항을 왼쪽으로 옮기고 $2k^2$으로 나눈다. $H = 0$이면 귀납으로 $E_j = E_0$이다.

**(2).** $\mathsf{D}$가 선형이므로
$$
\begin{aligned}
&\langle \mathsf{D}U^{j+1}, \mathsf{D}U^j \rangle_{\mathsf{D}} \\
&\quad = \lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2 - \frac{k^2}{4}\lVert \mathsf{D}d^j \rVert_{\mathsf{D}}^2
\end{aligned}
$$
이고 $\tfrac{c^2}{2} \cdot \tfrac{k^2}{4} = \tfrac{r^2h^2}{8}$이다. 부등식은 도약법 항목의 (6)의 (iii)에서 $h^2\lVert \mathsf{D}d^j \rVert_{\mathsf{D}}^2 \le 4\bigl( \cos\tfrac{\pi}{2N} \bigr)^2\lVert d^j \rVert_h^2$이므로 나온다.

**(3).** $\bigl( \cos\tfrac{\pi}{2N} \bigr)^2 < 1$이므로 (2)에서 $E_j \ge \tfrac{1}{2}(1 - r^2)\lVert d^j \rVert_h^2 + \tfrac{c^2}{2}\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}}^2$이다. 오른쪽의 두 항은 모두 $0$ 이상이므로 $E_j \ge 0$이고 $d^j$의 어림이 나오며 $\lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}} \le \tfrac{1}{c}\sqrt{2E_j}$이다. $U = \overline{U}^j \pm \tfrac{k}{2}d^j$이고 도약법 항목의 (6)의 (iii)에서 $\lVert \mathsf{D}d^j \rVert_{\mathsf{D}} \le \tfrac{2}{h}\lVert d^j \rVert_h$이므로
$$
\begin{aligned}
\lVert \mathsf{D}U \rVert_{\mathsf{D}} &\le \lVert \mathsf{D}\overline{U}^j \rVert_{\mathsf{D}} + \frac{k}{h}\lVert d^j \rVert_h \\
&\le \frac{\sqrt{2E_j}}{c} + \frac{r}{c}\sqrt{\frac{2E_j}{1 - r^2}}
\end{aligned}
$$
이다. $|U|_\infty$의 어림은 도약법 항목의 (5)의 (ii)이다.

$H^0 = 0$이면 $d^0 = G + \tfrac{r^2}{2k}\delta^2F$이고 $U^1 = F + kG + \tfrac{r^2}{2}\delta^2F$이다. 부분합 공식을 쓰면
$$
\begin{aligned}
\frac{1}{2}\lVert d^0 \rVert_h^2 &= \frac{1}{2}\lVert G \rVert_h^2 + \frac{r^2}{2k}\langle G, \delta^2F \rangle_h \\
&\quad + \frac{r^4}{8k^2}\lVert \delta^2F \rVert_h^2
\end{aligned}
$$
이고
$$
\begin{aligned}
&\frac{c^2}{2}\langle \mathsf{D}U^1, \mathsf{D}F \rangle_{\mathsf{D}} \\
&= \frac{c^2}{2}\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2 - \frac{c^2k}{2h^2}\langle G, \delta^2F \rangle_h \\
&\quad - \frac{c^2r^2}{4h^2}\lVert \delta^2F \rVert_h^2
\end{aligned}
$$
이다. $\tfrac{r^2}{2k} = \tfrac{c^2k}{2h^2}$이므로 $\langle G, \delta^2F \rangle_h$의 항이 지워지고, $\tfrac{r^4}{8k^2} = \tfrac{r^2c^2}{8h^2}$이므로 $E_0$의 식이 나온다. 마지막 문장은 (1)과 이 식에서 나온다.

**(4).** 도약법 항목의 (6)의 (i)에 의해 $\delta^2s^{N-1} = -4\bigl( \cos\tfrac{\pi}{2N} \bigr)^2s^{N-1}$이므로 $U^1$은 $s^{N-1}$의
$$
\begin{aligned}
1 &- 2\bigl( \sin\tfrac{\pi}{2N} \bigr)^2 \\
&\quad - 2\bigl( \cos\tfrac{\pi}{2N} \bigr)^2 = -1
\end{aligned}
$$
배이다. 따라서 $\overline{U}^0 = 0$이고 $d^0 = -\tfrac{2}{k}s^{N-1}$이다. $d^0$이 사인 벡터의 배수이므로 부분합 공식과 도약법 항목의 (6)의 (i)에 의해 $h^2\lVert \mathsf{D}d^0 \rVert_{\mathsf{D}}^2 = 4\bigl( \cos\tfrac{\pi}{2N} \bigr)^2\lVert d^0 \rVert_h^2$이고, (2)의 등식에서 $E_0 = \tfrac{1}{2}\bigl( 1 - \bigl( \cos\tfrac{\pi}{2N} \bigr)^2 \bigr)\lVert d^0 \rVert_h^2$이다. $d^0 \ne 0$이고 $\sin\tfrac{\pi}{2N} > 0$이므로 $E_0 > 0$이다. $N$이 커지면 $\bigl( \sin\tfrac{\pi}{2N} \bigr)^2$이 $0$으로 가므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[에너지를 손으로 확인하기]
$\ell = c = 1$, $N = 4$, $r = \tfrac{1}{2}$, $g = 0$, $F = (0, 1, 0, 0, 0)$이면 $h = \tfrac{1}{4}$, $k = \tfrac{1}{8}$이고 $U^1 = (0, \tfrac{3}{4}, \tfrac{1}{8}, 0, 0)$, $U^2 = (0, \tfrac{5}{32}, \tfrac{3}{8}, \tfrac{1}{32}, 0)$입니다.

- $d^0 = (0, -2, 1, 0, 0)$이므로 $\tfrac{1}{2}\lVert d^0 \rVert_h^2 = \tfrac{5}{8}$입니다. $\mathsf{D}U^0 = (4, -4, 0, 0)$, $\mathsf{D}U^1 = (3, -\tfrac{5}{2}, -\tfrac{1}{2}, 0)$이므로 곱의 쪽은 $\tfrac{1}{8} \cdot 22 = \tfrac{11}{4}$이고 $E_0 = \tfrac{27}{8}$입니다.
- $d^1 = (0, -\tfrac{19}{4}, 2, \tfrac{1}{4}, 0)$이므로 $\tfrac{1}{2}\lVert d^1 \rVert_h^2 = \tfrac{213}{64}$입니다. $\mathsf{D}U^2 = (\tfrac{5}{8}, \tfrac{7}{8}, -\tfrac{11}{8}, -\tfrac{1}{8})$이므로 곱의 쪽은 $\tfrac{1}{8} \cdot \tfrac{3}{8} = \tfrac{3}{64}$이고 $E_1 = \tfrac{216}{64} = \tfrac{27}{8}$입니다.

기울기에 있던 에너지의 대부분이 한 걸음 사이에 속도로 옮겨 갔지만 합은 같습니다.
:::

:::counterexample[$r > 1$이면 이산 에너지가 음수일 수 있다]
$\ell = c = 1$, $N = 2$, $F = (0, 1, 0)$이고 $G = (0, \gamma, 0)$이라 합시다. $h = \tfrac{1}{2}$, $k = \tfrac{r}{2}$이고 $U^1$의 가운데 값은 $1 + k\gamma - r^2$입니다. $\gamma$를 잡아 이 값을 $-1$로 만들면 $d^0$의 가운데 값은 $-\tfrac{2}{k} = -\tfrac{4}{r}$이고 $\mathsf{D}U^0 = (2, -2)$, $\mathsf{D}U^1 = (-2, 2)$입니다. 따라서
$$
E_0 = \frac{1}{4} \cdot \frac{16}{r^2} + \frac{1}{4}(-8) = \frac{4}{r^2} - 2
$$
이고 $r > \sqrt{2}$이면 $E_0 < 0$입니다. $N = 2$에서는 $\cos\tfrac{\pi}{2N} = \tfrac{1}{\sqrt{2}}$이므로 (2)의 계수 $1 - \tfrac{r^2}{2}$가 음수가 되는 때와 같습니다. 이때도 (1)의 보존은 성립하지만 크기를 막아 주지 못합니다.
:::

## 확인 질문

:::check[외력이 없고 $r < 1$일 때, 이산 에너지만으로 $|U^j|_\infty$가 모든 $j$에서 얼마 이하라고 할 수 있는가?]
$M = \lVert G \rVert_h^2 + c^2\lVert \mathsf{D}F \rVert_{\mathsf{D}}^2$으로 두면 (3)에서 $2E_j \le M$이므로
$$
|U^j|_\infty \le \frac{\sqrt{\ell M}}{2c}\Bigl( 1 + \frac{r}{\sqrt{1 - r^2}} \Bigr)
$$
입니다. 오른쪽에 $j$가 없으므로 아무리 오래 계산해도 이 값을 넘지 않습니다.
:::

:::check[$E_j$의 둘째 항을 $\tfrac{c^2}{2}\lVert \mathsf{D}U^j \rVert_{\mathsf{D}}^2$으로 바꾸어도 보존되는가?]
보존되지 않는 경우가 있습니다. 위의 예시에서 바꾼 값은 $j = 0$일 때 $\tfrac{5}{8} + \tfrac{1}{8} \cdot 32 = \tfrac{37}{8}$이고, $j = 1$일 때 $\tfrac{213}{64} + \tfrac{1}{8}\bigl( 9 + \tfrac{25}{4} + \tfrac{1}{4} \bigr) = \tfrac{213}{64} + \tfrac{31}{16} = \tfrac{337}{64}$입니다. 둘은 다릅니다.
:::
