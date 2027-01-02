---
title: 공의 위상 이동
title_en: Phase Shifts of a Sphere
aliases: [산란의 위상 이동, 부분파의 위상, phase shift of a partial wave, scattering phase, unitarity limit for a sphere]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "76Q05"]
level: grad
summary: 공에 부딪힌 파동의 차수마다의 성분은 나가는 파동의 위상만 밀린다는 것을 보이고, 진폭과 산란 단면적을 위상 이동으로 적는다. 차수마다 내보낼 수 있는 양의 한계와, 흡수하는 벽에서 나가는 파동이 작아지는 정도를 계산한다.
requires: [scattering-by-a-soft-sphere, scattering-by-a-hard-sphere, scattering-by-a-penetrable-sphere, spherical-hankel-functions, far-field-pattern, legendre-polynomials]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (37)–(40) p.140; 8장의 식 (18)–(22) p.150, 식 (24)–(27) p.151, 식 (34) p.152, 식 (38) p.153"
    checked: original
    note: "진폭과 단면적을 위상 이동으로 적는 식과, 나가는 성분의 계수 S 의 절댓값이 1 이라는 것, 공에서 값이 0 인 경우의 위상 이동과 그 낮은 파수에서의 크기를 견주었다. 양자역학의 말로 적혀 있고 그 단단한 공이 이 사이트의 부드러운 공이다. 단단한 공과 임피던스 벽의 식, (6)의 부등식은 이 사이트에서 썼다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "33.3절 식 (33.19)–(33.25) pp.171–172; 33.7절 식 (33.39)–(33.44) p.174"
    checked: original
    note: "들어오는 성분과 나가는 성분으로 나누는 방법과, 성분 하나의 단면적의 한계를 견주었다. 출처는 위상이 π/2 일 때 한계에 닿는다고 적으며 예시 '한계에 닿는 경우'가 그 경우이다. p.174 에는 값이 0 인 공의 위상 이동과 0차의 위상 −ka, 파수가 작을 때의 크기가 있어 (1), (4), (6)과 겹친다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이다. $k > 0$, $a > 0$, $t = ka$이고, 평면파 $e^{ik\langle x, d \rangle}$가 중심이 원점이고 반지름이 $a$인 공에 부딪힌다. 공은 [[scattering-by-a-soft-sphere|부드러운 공]], [[scattering-by-a-hard-sphere|단단한 공]], [[scattering-by-a-penetrable-sphere|소리가 지나가는 공]] 가운데 하나이다. $s = \langle \hat{x}, d \rangle$라 하면 $r > a$에서 전체 파동은
$$
\begin{aligned}
u &= \sum_{n=0}^{\infty}(2n + 1)\,i^n \\
&\qquad \cdot \bigl(b_n(kr) + c_n\mathsf{h}_n(kr)\bigr)\operatorname{Leg}_n(s)
\end{aligned}
$$
이고 $c_n$은 저마다 $-\frac{b_n(t)}{\mathsf{h}_n(t)}$, $-\frac{b_n'(t)}{\mathsf{h}_n'(t)}$, $-\frac{\operatorname{Re}D_n}{D_n}$이다. $b_n$, $\mathsf{h}_n$, $\mathsf{y}_n$은 [[spherical-hankel-functions|구면 한켈 함수]]의 것이고 $A$는 산란파의 [[far-field-pattern|먼 곳에서의 모양]], $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$는 산란 단면적이다. $A$는 산란 진폭이라고도 한다. $S_n = 1 + 2c_n$으로 둔다. 다음이 성립한다.

1. (**위상만 밀린다**) $|S_n| = 1$이다. $S_n = e^{2i\delta_n}$인 실수 $\delta_n$을 $n$차 **위상 이동**(phase shift)이라 하고, 이것은 $\pi$의 정수배를 더하는 것을 빼고 정해진다. $r > a$에서
   $$
   \begin{aligned}
   &b_n(kr) + c_n\mathsf{h}_n(kr) \\
   &\ = \tfrac12\bigl(\overline{\mathsf{h}_n(kr)} + S_n\mathsf{h}_n(kr)\bigr) \\
   &\ = e^{i\delta_n}\bigl(\cos\delta_n\,b_n(kr) \\
   &\qquad\qquad - \sin\delta_n\,\mathsf{y}_n(kr)\bigr)
   \end{aligned}
   $$
   이다. 부드러운 공에서 $S_n = -\overline{\mathsf{h}_n(t)}/\mathsf{h}_n(t)$이고 단단한 공에서 $S_n = -\overline{\mathsf{h}_n'(t)}/\mathsf{h}_n'(t)$이다.
2. (**진폭과 단면적**)
   $$
   \begin{aligned}
   &A = \frac{1}{2ik}\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot (S_n - 1)\operatorname{Leg}_n(s) \\
   &\ \ = \frac1k\sum_{n=0}^{\infty}(2n + 1)e^{i\delta_n}\sin\delta_n \\
   &\qquad \cdot \operatorname{Leg}_n(s), \\
   &\Sigma_{\mathrm{sc}} \\
   &\ \ = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\sin^2\delta_n
   \end{aligned}
   $$
   이고 $\Sigma_{\mathrm{sc}} = \frac{4\pi}{k}\operatorname{Im}A(d)$이다.
3. (**차수마다의 한계**) $\Sigma_{\mathrm{sc}}$에서 $n$차 항은 $\frac{4\pi(2n + 1)}{k^2}$ 이하이고, 같은 것은 정확히 $S_n = -1$일 때이다. 부드러운 공에서는 $\mathsf{y}_n(t) = 0$일 때이고, $n = 0$이면 $\cos t = 0$일 때이다.
4. (**부드러운 공의 $0$차**) $S_0 = e^{-2ika}$이므로 $\delta_0 = -ka$로 잡을 수 있고, $0$차 항의 단면적은 $4\pi a^2\bigl(\frac{\sin t}{t}\bigr)^2$이다.
5. (**흡수하는 벽**) $\beta \in \mathbb{C}$가 상수이고 $\operatorname{Re}\beta \ge 0$이라 하자. $w(r) = b_n(kr) + c_n\mathsf{h}_n(kr)$가 $w'(a) = -ik\beta w(a)$를 만족하는 $c_n$은 하나뿐이고, $N = \mathsf{h}_n'(t) + i\beta\mathsf{h}_n(t)$일 때 $S_n = 1 + 2c_n$은
   $$
   \begin{aligned}
   S_n &= -\frac{\overline{\mathsf{h}_n'(t)} + i\beta\,\overline{\mathsf{h}_n(t)}}{N}, \\
   1 - |S_n|^2 &= \frac{4\operatorname{Re}\beta}{t^2|N|^2}
   \end{aligned}
   $$
   이다. 따라서 $|S_n| \le 1$이고, 같은 것은 정확히 $\operatorname{Re}\beta = 0$일 때이다.
6. (**낮은 진동수**) 부드러운 공에서
   $$
   |\sin\delta_n| \le \frac{t^{2n+1}}{(2n + 1)!!\,(2n - 1)!!}
   $$
   이다. $(-1)!! = 1$로 읽는다.
:::

:::english
The space dimension is $3$. Let $k > 0$, $a > 0$, $t = ka$, and let the plane wave $e^{ik\langle x, d \rangle}$ meet the ball of radius $a$ centred at the origin, which is a soft sphere, a hard sphere or a penetrable sphere. With $s = \langle \hat{x}, d \rangle$, the total wave for $r > a$ is
$$
\begin{aligned}
u &= \sum_{n=0}^{\infty}(2n + 1)\,i^n \\
&\qquad \cdot \bigl(b_n(kr) + c_n\mathsf{h}_n(kr)\bigr)\operatorname{Leg}_n(s)
\end{aligned}
$$
where $c_n$ is $-\frac{b_n(t)}{\mathsf{h}_n(t)}$, $-\frac{b_n'(t)}{\mathsf{h}_n'(t)}$ and $-\frac{\operatorname{Re}D_n}{D_n}$ respectively. The functions $b_n$, $\mathsf{h}_n$, $\mathsf{y}_n$ are those of the spherical Hankel functions, and $A$ is the far field pattern of the scattered wave, also called the scattering amplitude, and $\Sigma_{\mathrm{sc}} = \int_{\mathbb{S}^2}|A|^2\,d\sigma$ is the scattering cross section. Put $S_n = 1 + 2c_n$. The following hold.

1. (**Only the phase moves**) $|S_n| = 1$. A real $\delta_n$ with $S_n = e^{2i\delta_n}$ is called the **phase shift** of degree $n$; it is determined up to integer multiples of $\pi$. For $r > a$
   $$
   \begin{aligned}
   &b_n(kr) + c_n\mathsf{h}_n(kr) \\
   &\ = \tfrac12\bigl(\overline{\mathsf{h}_n(kr)} + S_n\mathsf{h}_n(kr)\bigr) \\
   &\ = e^{i\delta_n}\bigl(\cos\delta_n\,b_n(kr) \\
   &\qquad\qquad - \sin\delta_n\,\mathsf{y}_n(kr)\bigr) .
   \end{aligned}
   $$
   For the soft sphere $S_n = -\overline{\mathsf{h}_n(t)}/\mathsf{h}_n(t)$, and for the hard sphere $S_n = -\overline{\mathsf{h}_n'(t)}/\mathsf{h}_n'(t)$.
2. (**Amplitude and cross section**)
   $$
   \begin{aligned}
   &A = \frac{1}{2ik}\sum_{n=0}^{\infty}(2n + 1) \\
   &\qquad \cdot (S_n - 1)\operatorname{Leg}_n(s) \\
   &\ \ = \frac1k\sum_{n=0}^{\infty}(2n + 1)e^{i\delta_n}\sin\delta_n \\
   &\qquad \cdot \operatorname{Leg}_n(s), \\
   &\Sigma_{\mathrm{sc}} \\
   &\ \ = \frac{4\pi}{k^2}\sum_{n=0}^{\infty}(2n + 1)\sin^2\delta_n ,
   \end{aligned}
   $$
   and $\Sigma_{\mathrm{sc}} = \frac{4\pi}{k}\operatorname{Im}A(d)$.
3. (**The limit for each degree**) The term of degree $n$ in $\Sigma_{\mathrm{sc}}$ is at most $\frac{4\pi(2n + 1)}{k^2}$, with equality exactly when $S_n = -1$. For the soft sphere this means $\mathsf{y}_n(t) = 0$, and for $n = 0$ it means $\cos t = 0$.
4. (**Degree $0$ for the soft sphere**) $S_0 = e^{-2ika}$, so one may take $\delta_0 = -ka$, and the term of degree $0$ in the cross section is $4\pi a^2\bigl(\frac{\sin t}{t}\bigr)^2$.
5. (**An absorbing wall**) Let $\beta \in \mathbb{C}$ be constant with $\operatorname{Re}\beta \ge 0$. There is exactly one $c_n$ for which $w(r) = b_n(kr) + c_n\mathsf{h}_n(kr)$ satisfies $w'(a) = -ik\beta w(a)$, and with $N = \mathsf{h}_n'(t) + i\beta\mathsf{h}_n(t)$ the number $S_n = 1 + 2c_n$ satisfies
   $$
   \begin{aligned}
   S_n &= -\frac{\overline{\mathsf{h}_n'(t)} + i\beta\,\overline{\mathsf{h}_n(t)}}{N}, \\
   1 - |S_n|^2 &= \frac{4\operatorname{Re}\beta}{t^2|N|^2} .
   \end{aligned}
   $$
   Hence $|S_n| \le 1$, with equality exactly when $\operatorname{Re}\beta = 0$.
6. (**Low frequency**) For the soft sphere
   $$
   |\sin\delta_n| \le \frac{t^{2n+1}}{(2n + 1)!!\,(2n - 1)!!} ,
   $$
   where $(-1)!! = 1$.
:::

## 직관

평면파를 구면조화함수의 차수로 나누면, 차수마다 안으로 모여드는 파동과 밖으로 퍼지는 파동이 같은 크기로 들어 있습니다. 공이 있어도 모여드는 파동은 공에 닿기 전이므로 그대로입니다. 공은 퍼지는 파동만 바꿉니다. 공이 에너지를 삼키지 않으면 나가는 크기가 들어온 크기와 같아야 하므로, 바뀔 수 있는 것은 위상뿐입니다.

그래서 차수마다 산란의 모든 정보가 실수 하나에 들어 있습니다. 위상이 밀리지 않으면 산란이 없고, $S_n$이 $-1$이 되어 나가는 파동이 뒤집히면 산란이 가장 큽니다. 어떤 재료로 공을 만들어도 한 차수에서 그보다 더 산란시킬 수는 없습니다.

## 증명

:::idea
$b_n = \frac12(\mathsf{h}_n + \overline{\mathsf{h}_n})$을 넣으면 모든 것이 $S_n$의 식이 된다. $S_n$은 어떤 수와 그 켤레의 비이므로 절댓값이 $1$이다.
:::

:::hint[1]
$c_n = -\frac{\operatorname{Re}z}{z}$이면 $1 + 2c_n = -\frac{\overline{z}}{z}$이다.
:::

:::hint[2]
(5)에서는 분자와 분모의 절댓값의 제곱의 차를 구하고 $\operatorname{Im}(\overline{\mathsf{h}_n}\,\mathsf{h}_n') = \frac{1}{t^2}$을 쓴다.
:::

:::proof
**1의 증명.** 변수가 양수일 때 $b_n$과 $\mathsf{y}_n$은 실수이고 $\mathsf{h}_n = b_n + i\mathsf{y}_n$이다. 세 경우에 $c_n = -\frac{\operatorname{Re}z}{z}$이고 $z$는 저마다 $\mathsf{h}_n(t)$, $\mathsf{h}_n'(t)$, $D_n$이며 $0$이 아니다. 그러므로
$$
S_n = \frac{z - 2\operatorname{Re}z}{z} = -\frac{\overline{z}}{z}
$$
이고 $|S_n| = 1$이다. $b_n = \frac12(\mathsf{h}_n + \overline{\mathsf{h}_n})$을 넣으면 첫 등식이 나온다. $S_n = e^{2i\delta_n}$이면 그것은 $e^{i\delta_n}\operatorname{Re}(e^{i\delta_n}\mathsf{h}_n(kr))$이고, 실수부를 풀어 쓰면 둘째 등식이다.

**2의 증명.** 부드러운 공과 단단한 공의 산란의 (2)와 (3), 소리가 지나가는 공의 산란의 (5)에 의해 $A = -\frac ik\sum_n(2n + 1)c_n\operatorname{Leg}_n(s)$이고 $\Sigma_{\mathrm{sc}} = \frac{4\pi}{k^2}\sum_n(2n + 1)|c_n|^2$이다. 여기에
$$
c_n = \frac{S_n - 1}{2} = i\,e^{i\delta_n}\sin\delta_n
$$
을 넣는다. $\hat{x} = d$이면 $\operatorname{Leg}_n(1) = 1$이고 $\operatorname{Im}(e^{i\delta_n}\sin\delta_n) = \sin^2\delta_n$이므로 마지막 식이 나온다.

**3의 증명.** $\sin^2\delta_n \le 1$이고, 같은 것은 정확히 $e^{2i\delta_n} = -1$일 때이다. 부드러운 공에서 $S_n = -1$은 $\overline{\mathsf{h}_n(t)} = \mathsf{h}_n(t)$, 곧 $\mathsf{y}_n(t) = 0$이라는 말이다. $\mathsf{y}_0(t) = -\frac{\cos t}{t}$이다.

**4의 증명.** $\mathsf{h}_0(t) = -\frac{ie^{it}}{t}$이므로 $S_0 = e^{-2it}$이다. $\sin^2\delta_0 = \sin^2t$를 (2)에 넣는다.

**5의 증명.** 조건은 $b_n'(t) + i\beta b_n(t) + c_nN = 0$이다. 구면 한켈 함수의 (2)에서 $\operatorname{Im}(\overline{\mathsf{h}_n(t)}\,\mathsf{h}_n'(t)) = \frac{1}{t^2}$이다. $N = 0$이면 $\mathsf{h}_n'(t) = -i\beta\mathsf{h}_n(t)$이고 이 허수부가 $-\operatorname{Re}\beta\,|\mathsf{h}_n(t)|^2 \le 0$이 되어 모순이다. 그러므로 $c_n$은 하나뿐이다. $M = \overline{\mathsf{h}_n'(t)} + i\beta\,\overline{\mathsf{h}_n(t)}$라 하면 $2(b_n'(t) + i\beta b_n(t)) = N + M$이므로 $S_n = -\frac MN$이다. 또
$$
\begin{aligned}
&|M|^2 - |N|^2 \\
&\ = 2\operatorname{Re}\bigl(i\beta(\overline{\mathsf{h}_n}\,\mathsf{h}_n' - \mathsf{h}_n\overline{\mathsf{h}_n'})\bigr) \\
&\ = 2\operatorname{Re}\Bigl(i\beta \cdot \frac{2i}{t^2}\Bigr) = -\frac{4\operatorname{Re}\beta}{t^2}
\end{aligned}
$$
이다. 함수의 값은 모두 $t$에서의 것이다. $|N|^2$으로 나눈다.

**6의 증명.** $|\sin\delta_n| = |c_n| = \frac{|b_n(t)|}{|\mathsf{h}_n(t)|}$이다. 구면 한켈 함수의 (4)의 (iii)이 그 어림이다.
:::

## 예시와 반례

:::example[ka 가 1 인 부드러운 공]
$a = 1$, $k = 1$이면 다음과 같습니다. $\delta_n$은 $-\frac\pi2$와 $\frac\pi2$ 사이에서 골랐습니다.

| $n$ | $\delta_n$ | $n$차 항의 단면적 |
|---|---|---|
| $0$ | $-1$ | $8.898$ |
| $1$ | $-0.2146$ | $1.710$ |
| $2$ | $-0.01721$ | $0.0186$ |
| $3$ | $-0.00054$ | $0.00003$ |

합은 $10.626$입니다. 차수가 $ka$를 넘으면 위상이 거의 밀리지 않으므로 몇 항이면 충분합니다.
:::

:::example[부드러운 공과 단단한 공의 부호]
같은 $ka = 1$에서 단단한 공의 $\delta_1$은 $0.1071$로 양수이고 부드러운 공의 $\delta_1$은 음수입니다. 먼 곳에서 $n$차 성분은 $\frac{1}{kr}\sin(kr - \frac{n\pi}{2} + \delta_n)$의 꼴이므로, $\delta_n$이 음수이면 물결이 밖으로 밀려나고 양수이면 안으로 당겨진 것입니다. 부드러운 공의 $0$차에서 $\delta_0 = -ka$라는 것은 원점에서 시작하던 물결이 표면에서 시작하도록 꼭 $a$만큼 밀려났다는 뜻입니다.
:::

:::example[한계에 닿는 경우]
부드러운 공에서 $ka = \frac\pi2$이면 $0$차 항이 한계 $\frac{4\pi}{k^2}$에 닿습니다. $a$로 적으면 $\frac{16a^2}{\pi}$이고 약 $5.09a^2$입니다. 물속의 기포처럼 작은 공도 공명하는 진동수에서는 $0$차의 위상이 $\frac\pi2$ 가까이 밀려 한계에 가까워집니다. 그때 단면적은 공의 크기가 아니라 파장으로 정해집니다.
:::

:::counterexample[흡수하는 벽에서는 실수인 위상이 없다]
$\beta = 1$이고 $n = 0$, $t = 1$이면 $\mathsf{h}_0'(1) = (i - 1)\mathsf{h}_0(1)$이므로 $N = (2i - 1)\mathsf{h}_0(1)$이고 $|N|^2 = 5$입니다. (5)에서 $|S_0|^2 = 1 - \frac45 = \frac15$입니다. 절댓값이 $1$이 아니므로 $S_0 = e^{2i\delta}$인 실수 $\delta$는 없습니다. 나가는 에너지가 들어온 것의 $\frac15$뿐이고 나머지는 벽이 삼킵니다. 이때에는 (2)의 $\sin^2\delta_n$의 식을 쓸 수 없고 $|c_n|^2 = \frac{|S_n - 1|^2}{4}$을 써야 합니다.
:::

## 확인 질문

:::check[모든 위상 이동이 π 의 정수배이면 산란파는 무엇인가요?]
$0$입니다. $S_n = 1$이므로 $c_n = 0$입니다. 부드러운 공의 $0$차는 $ka$가 $\pi$의 정수배이면 이렇게 되지만, 그때 다른 차수의 위상은 밀려 있습니다.
:::

:::check[벽이 모두 삼켜서 어떤 차수에서 S_n 이 0 이면 그 차수의 산란 단면적도 0 인가요?]
아닙니다. $c_n = -\frac12$이므로 그 항은 $\frac{\pi(2n + 1)}{k^2}$입니다. 나가는 성분을 없애려면 평면파에 본래 들어 있던 나가는 성분을 산란파가 지워야 합니다.
:::
