---
title: 기본 함수가 주는 쌍정칙 함수
title_en: Biholomorphic Functions from Elementary Functions
aliases: [띠와 부채꼴, 주콥스키 함수, 쾨베 함수, Joukowski map, Koebe function]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "일차함수, 지수함수, 거듭제곱, z + 1/z, z/(1 − z)² 이 어느 열린집합을 어느 열린집합으로 옮기는 쌍정칙 함수인지 정한다. 지수함수는 가로 띠를 부채꼴로, 거듭제곱은 부채꼴을 더 넓은 부채꼴로, z + 1/z 은 단위원의 바깥을 선분을 뺀 평면으로, 쾨베 함수 z/(1 − z)² 은 단위 원판을 −1/4 에서 왼쪽으로 뻗은 반직선을 뺀 평면으로 옮긴다."
requires: [biholomorphic-function, injective-holomorphic-function, complex-derivative, complex-derivative-rules, complex-exponential-is-onto, addition-law-of-complex-exponential, derivative-of-complex-exponential, complex-exponential-function, principal-logarithm, polar-form, upper-half-plane, right-half-plane, inverse-cosine, cosine-and-sine, definition-of-pi, nth-roots-of-complex-numbers, power-of-a-complex-number, modulus-of-complex-number, complex-triangle-inequality, complex-conjugate, continuity-of-complex-operations, exponential-function, natural-logarithm, complex-plane-as-metric-space, open-set-in-metric-space, topology-examples, square-root-exists, interval, complex-number, complex-field]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "1.2.4 소절 Mapping properties of the exponential (pp.17–18); 2.2.3 소절, Exercise 2.2.14 (p.35), 2.2.15–2.2.17 (p.37); 2.3.1 소절 The function zⁿ (pp.39–40)"
    checked: original
    note: "(2)의 띠와 부채꼴은 출처 p.18 의 본문에 있다. 출처는 지수함수가 띠 a < y < b 를 부채꼴로 보낸다고 적고, 한쪽 가장자리를 넣은 띠 2kπ < Im z ≤ 2(k + 1)π 를 ℂ − {0} 으로 일대일로 보낸다고 적는다. (1)은 Exercise 2.2.14(p.35), (3)의 z² 과 오른쪽 반평면은 Exercise 2.2.16 의 b)(p.37), 제1사분면을 상반평면으로 보내는 z² 은 2.3.1 소절(p.40)에 경계를 넣은 꼴로 있다. (4)의 z + 1/z 은 Exercise 2.2.17(p.37)이 다룬다. 확인 질문 '띠를 단위 원판으로 옮기려면?'은 Exercise 2.2.15(p.37: 띠 0 < Im z < π 를 상반평면과 단위 원판으로 옮기기)와 같은 발상이고, 예시 '반평면을 띠로 펴기'의 함수는 그 연습문제 a)의 답이 되는 것의 역함수이다. 반례 '단위 원판 전체 위의 제곱'은 Exercise 2.2.16 의 a)(z² 이 ℂ − {0} 에서 2 대 1)와 같은 발상이다."
  - ref: qu-univalent-functions
    loc: "1.2절 Univalent functions, Definition 1.2.1 뒤의 문단과 그 다음 식 (p.8)"
    checked: original
    note: "출처는 z/(1 − z)² = z + 2z² + 3z³ + … 을 쾨베 함수(Koebe function)라 부른다. (5)의 이름은 여기서 왔다. 이어서 이 함수를 (1/4)((1 + z)/(1 − z))² − 1/4 로도 쓰고, (5)의 (ii)의 식이 그것이다."
  - ref: beck-first-course-complex-analysis
    loc: "Exponential and Trigonometric Functions 절, source/sec_exptrigfcts.ptx:147–168(그림 설명); 연습문제 source/exercises-chap3.ptx:542–573, :989–996, :1006–1018"
    checked: original
    note: "그림 설명은 지수함수가 세로 직선을 원으로, 가로 직선을 반직선으로 보낸다고 적고, (2)에서 띠가 부채꼴이 되는 것과 같은 내용이다. 연습문제 :542–573 은 두 선분과 직사각형의 지수함수에 의한 상을, :989–996 은 고리 1 < |z| < e 의 주 로그에 의한 상을 묻는다. :1006–1018 은 로그의 가지가 그 상으로 가는 전단사이고 역함수가 지수함수임을 보이게 하는 문제로, (2)의 역함수에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
쌍정칙 함수와 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이고, 복소 지수함수는 [[complex-exponential-function]], 0 과 음의 실수를 뺀 평면 $\Omega$와 주 로그 $\operatorname{Log}$는 [[principal-logarithm|주 로그]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 오른쪽 반평면 $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]]의 것이다. 거듭제곱은 [[power-of-a-complex-number]], 절댓값은 [[modulus-of-complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 원주율은 [[definition-of-pi|원주율]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다.

**띠와 부채꼴.** 실수 $\alpha < \beta$에 대하여
$$
\begin{aligned}
&\operatorname{Strip}(\alpha, \beta) \\
&\quad = \{z \in \mathbb{C} : \alpha < \operatorname{Im} z < \beta\}, \\
&\operatorname{Sect}(\alpha, \beta) \\
&\quad = \{r\exp(i\theta) : r, \theta \in \mathbb{R}, \\
&\qquad 0 < r,\ \alpha < \theta < \beta\}
\end{aligned}
$$
로 쓰고 각각 **띠**(strip), **부채꼴**(sector)이라 한다. 부채꼴에는 $0$이 들지 않고, $\operatorname{Sect}(\alpha, \beta) = \exp(\operatorname{Strip}(\alpha, \beta))$이다.

다음이 성립한다. 아래에서 "$X$에서 $Y$로의 쌍정칙 함수를 준다"는 것은 $X$, $Y$가 열린집합이고, 함수를 $X$로 제한하고 공역을 $Y$로 둔 것이 쌍정칙 함수라는 뜻이다.

1. (**일차함수**) $a \ne 0$과 $b$가 복소수이면 $az + b$는 $\mathbb{C}$에서 $\mathbb{C}$로의 쌍정칙 함수를 주고, 역함수의 값은 $(w - b)/a$이다. $X \subseteq \mathbb{C}$가 열린집합이면 $X$에서 $\{az + b : z \in X\}$로의 쌍정칙 함수를 준다.
2. (**지수함수: 띠에서 부채꼴로**) $\beta - \alpha \le 2\pi$이면 $\exp$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수를 준다. $c = (\alpha + \beta)/2$로 두면 그 역함수의 값은 $w \in \operatorname{Sect}(\alpha, \beta)$에서
   $$
   ci + \operatorname{Log}\bigl(\exp(-ci)\,w\bigr)
   $$
   이다. 또 $\operatorname{Sect}(-\pi, \pi) = \Omega$, $\operatorname{Sect}(0, \pi) = \mathfrak{H}$, $\operatorname{Sect}(-\pi/2, \pi/2) = \mathbb{H}_0$이고 $\operatorname{Sect}(0, \pi/2) = \{z \in \mathbb{C} : 0 < \operatorname{Re} z,\ 0 < \operatorname{Im} z\}$이다.
3. (**거듭제곱: 부채꼴을 넓히기**) $m$이 자연수이고 $m(\beta - \alpha) \le 2\pi$이면 $z^m$은 $\operatorname{Sect}(\alpha, \beta)$에서 $\operatorname{Sect}(m\alpha, m\beta)$로의 쌍정칙 함수를 준다. 특히 $z^2$은
   - (i) $\mathbb{H}_0$에서 $\Omega$로의 쌍정칙 함수를 주고, 그 역함수의 값은 $\exp\bigl(\tfrac{1}{2}\operatorname{Log} w\bigr)$이다.
   - (ii) $\operatorname{Sect}(0, \pi/2)$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.
4. (**$z + 1/z$**) $\mathbb{C} - \{0\}$의 $z$에서의 값이 $q(z) = z + 1/z$인 정칙함수 $q$를 생각하고($q$는 이 항목 안의 이름이다), $J_0 = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$로 두자($J_0$도 이 항목 안의 이름이다).
   - (i) $z$, $w \in \mathbb{C} - \{0\}$에 대하여 $q(z) = q(w)$인 것은 정확히 $w = z$이거나 $w = 1/z$일 때이다. $q(z) \in J_0$인 것은 정확히 $|z| = 1$일 때이다. 또 $\operatorname{Im} q(z) = (1 - |z|^{-2}) \operatorname{Im} z$이다.
   - (ii) $q$는 $\{z \in \mathbb{C} : 1 < |z|\}$에서 $\mathbb{C} - J_0$으로, 또 $\mathbb{D} - \{0\}$에서 $\mathbb{C} - J_0$으로의 쌍정칙 함수를 준다.
   - (iii) $q$는 $\{z \in \mathfrak{H} : 1 < |z|\}$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.
5. (**쾨베 함수**) $z \in \mathbb{D}$에서의 값이
   $$
   \mathsf{k}(z) = \frac{z}{(1 - z)^2}
   $$
   인 함수 $\mathsf{k} : \mathbb{D} \to \mathbb{C}$를 **쾨베 함수**(Koebe function)라 한다.
   - (i) $(1 + z)/(1 - z)$는 $\mathbb{D}$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 주고, 그 역함수의 값은 $(w - 1)/(w + 1)$이다.
   - (ii) $\mathbb{D}$의 모든 $z$에서
     $$
     \mathsf{k}(z) = \frac{1}{4}\left(\frac{1 + z}{1 - z}\right)^2 - \frac{1}{4}
     $$
     이고 $\mathsf{k}'(z) = (1 + z)/(1 - z)^3$이다. 특히 $\mathsf{k}(0) = 0$, $\mathsf{k}'(0) = 1$이다.
   - (iii) $\mathsf{k}$는 $\mathbb{D}$에서 $\mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le -1/4\}$로의 쌍정칙 함수를 준다.
:::

:::english
Biholomorphic functions and the unit disc $\mathbb{D}$ are those of the entry on biholomorphic functions; the complex exponential function is that of its entry; the plane with $0$ and the negative real numbers removed, $\Omega$, and the principal logarithm $\operatorname{Log}$ are those of the entry on the principal logarithm; the upper half-plane $\mathfrak{H}$ and the right half-plane $\mathbb{H}_0$ are those of their entries. Powers, the modulus, the operations of the field $\mathbb{C}$, the function $\iota$, the convention of writing real numbers in place of complex numbers, and $\pi$ are those of their entries. Open sets are those of the entry on open sets in metric spaces, taken in $(\mathbb{C}, d)$.

**Strips and sectors.** For real numbers $\alpha < \beta$ we write
$$
\begin{aligned}
&\operatorname{Strip}(\alpha, \beta) \\
&\quad = \{z \in \mathbb{C} : \alpha < \operatorname{Im} z < \beta\}, \\
&\operatorname{Sect}(\alpha, \beta) \\
&\quad = \{r\exp(i\theta) : r, \theta \in \mathbb{R}, \\
&\qquad 0 < r,\ \alpha < \theta < \beta\}
\end{aligned}
$$
and call them a **strip** and a **sector** respectively. A sector does not contain $0$, and $\operatorname{Sect}(\alpha, \beta) = \exp(\operatorname{Strip}(\alpha, \beta))$.

The following hold. Below, saying that a function "gives a biholomorphic function from $X$ to $Y$" means that $X$ and $Y$ are open sets and that the function, restricted to $X$ and with codomain $Y$, is a biholomorphic function.

1. (**Linear functions**) If $a \ne 0$ and $b$ are complex numbers, then $az + b$ gives a biholomorphic function from $\mathbb{C}$ to $\mathbb{C}$, and the value of the inverse function is $(w - b)/a$. If $X \subseteq \mathbb{C}$ is an open set, it gives a biholomorphic function from $X$ to $\{az + b : z \in X\}$.
2. (**The exponential function: from strips to sectors**) If $\beta - \alpha \le 2\pi$, then $\exp$ gives a biholomorphic function from $\operatorname{Strip}(\alpha, \beta)$ to $\operatorname{Sect}(\alpha, \beta)$. With $c = (\alpha + \beta)/2$, the value of the inverse function at $w \in \operatorname{Sect}(\alpha, \beta)$ is
   $$
   ci + \operatorname{Log}\bigl(\exp(-ci)\,w\bigr).
   $$
   Moreover $\operatorname{Sect}(-\pi, \pi) = \Omega$, $\operatorname{Sect}(0, \pi) = \mathfrak{H}$, $\operatorname{Sect}(-\pi/2, \pi/2) = \mathbb{H}_0$ and $\operatorname{Sect}(0, \pi/2) = \{z \in \mathbb{C} : 0 < \operatorname{Re} z,\ 0 < \operatorname{Im} z\}$.
3. (**Powers: widening sectors**) If $m$ is a natural number and $m(\beta - \alpha) \le 2\pi$, then $z^m$ gives a biholomorphic function from $\operatorname{Sect}(\alpha, \beta)$ to $\operatorname{Sect}(m\alpha, m\beta)$. In particular, $z^2$
   - (i) gives a biholomorphic function from $\mathbb{H}_0$ to $\Omega$, and the value of its inverse function is $\exp\bigl(\tfrac{1}{2}\operatorname{Log} w\bigr)$;
   - (ii) gives a biholomorphic function from $\operatorname{Sect}(0, \pi/2)$ to $\mathfrak{H}$.
4. (**$z + 1/z$**) Consider the holomorphic function $q$ whose value at $z \in \mathbb{C} - \{0\}$ is $q(z) = z + 1/z$ (the name $q$ is used only in this entry), and put $J_0 = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$ (the name $J_0$ is also used only in this entry).
   - (i) For $z, w \in \mathbb{C} - \{0\}$, $q(z) = q(w)$ exactly when $w = z$ or $w = 1/z$. $q(z) \in J_0$ exactly when $|z| = 1$. Moreover $\operatorname{Im} q(z) = (1 - |z|^{-2}) \operatorname{Im} z$.
   - (ii) $q$ gives a biholomorphic function from $\{z \in \mathbb{C} : 1 < |z|\}$ to $\mathbb{C} - J_0$, and also from $\mathbb{D} - \{0\}$ to $\mathbb{C} - J_0$.
   - (iii) $q$ gives a biholomorphic function from $\{z \in \mathfrak{H} : 1 < |z|\}$ to $\mathfrak{H}$.
5. (**The Koebe function**) The function $\mathsf{k} : \mathbb{D} \to \mathbb{C}$ whose value at $z \in \mathbb{D}$ is
   $$
   \mathsf{k}(z) = \frac{z}{(1 - z)^2}
   $$
   is called the **Koebe function**.
   - (i) $(1 + z)/(1 - z)$ gives a biholomorphic function from $\mathbb{D}$ to $\mathbb{H}_0$, and the value of its inverse function is $(w - 1)/(w + 1)$.
   - (ii) For every $z$ in $\mathbb{D}$,
     $$
     \mathsf{k}(z) = \frac{1}{4}\left(\frac{1 + z}{1 - z}\right)^2 - \frac{1}{4}
     $$
     and $\mathsf{k}'(z) = (1 + z)/(1 - z)^3$. In particular $\mathsf{k}(0) = 0$ and $\mathsf{k}'(0) = 1$.
   - (iii) $\mathsf{k}$ gives a biholomorphic function from $\mathbb{D}$ to $\mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ t \le -1/4\}$.
:::

## 직관

지수함수는 $z = x + yi$를 절댓값이 $\exp(x)$이고 편각이 $y$인 수로 보냅니다. 가로 직선은 $0$에서 나가는 반직선이 되고, 가로 직선이 모인 띠는 반직선이 모인 부채꼴이 됩니다. 띠의 폭이 $2\pi$를 넘지 않으면 반직선이 겹치지 않아 단사입니다.

거듭제곱 $z^m$은 편각을 $m$배로 만드므로 부채꼴을 $m$배로 벌립니다. 띠에서 보면 이것은 $m$을 곱하는 일차함수일 뿐입니다. (3)의 증명은 그대로 띠에 내려가 곱하고 다시 올라오는 것입니다.

$z + 1/z$은 $z$와 $1/z$에서 값이 같습니다. 단위원의 안쪽과 바깥쪽이 $1/z$로 짝지어지므로 한쪽만 잡으면 단사가 되고, 단위원 자신은 두 겹으로 접혀 선분이 됩니다.

쾨베 함수는 이런 조각을 이어 붙인 것입니다. 원판을 오른쪽 반평면으로 옮기고, 제곱해 $\Omega$로 벌린 다음, $1/4$배 하고 $1/4$만큼 왼쪽으로 옮깁니다. 그래서 상은 $\Omega$를 줄이고 옮긴 것, 곧 $-1/4$에서 왼쪽으로 뻗은 반직선을 뺀 평면입니다.

:::figure{name="elementary-biholomorphic-maps" alt="네 줄의 그림. 왼쪽은 정의역, 오른쪽은 상이다. 띠가 상반평면으로, 제1사분면이 상반평면으로, 단위원의 바깥이 선분을 뺀 평면으로, 단위 원판이 반직선을 뺀 평면으로 가고, 눈금 곡선도 함께 옮겨져 있다."}
왼쪽의 초록 열린집합이 오른쪽의 초록 열린집합으로 옮겨지고, 파랑과 주황 곡선은 저마다 같은 색의 곡선으로 갑니다. 띠의 폭 $\beta$, 지수 $m$, 셋째 줄의 굵은 원의 반지름 $R$을 바꿀 수 있습니다. 점선과, 오른쪽 가로축 위의 굵은 선분과 반직선은 집합에 들지 않는 경계입니다. 줄마다 왼쪽과 오른쪽의 축척이 다를 수 있습니다.
:::

## 증명

:::idea
단사인 정칙함수는 상으로의 쌍정칙 함수이므로([[biholomorphic-function|쌍정칙 함수]]의 (4)) 단사와 상만 정하면 된다. 부채꼴에서의 거듭제곱과 쾨베 함수는 이미 얻은 쌍정칙 함수의 합성으로 쓴다.
:::

:::hint
$q(z) - q(w) = (z - w)\bigl(1 - (zw)^{-1}\bigr)$이다. $|z| = 1$이면 $1/z = \overline{z}$이므로 $q(z) = 2\operatorname{Re} z$이다.
:::

:::proof
정의역이 열린집합인 단사인 정칙함수는 쌍정칙 함수의 (4)에 의해 그 상으로의 쌍정칙 함수를 주고, 상은 열린집합이다. 아래에서 이것을 (★)로 인용한다. 또 $h : Z \to \mathbb{R}$가 열린집합 $Z \subseteq \mathbb{C}$ 위의 연속함수이면 $h$의 값이 정한 열린 구간에 드는 점의 집합은 열린집합이다. $\operatorname{Re}$, $\operatorname{Im}$과 절댓값은 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (2)) 띠와 $\{z : 1 < |z|\}$, $\mathbb{D} - \{0\}$, $\{z \in \mathfrak{H} : 1 < |z|\}$는 열린집합이다. $z = x + yi$이면 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (4)에 의해 $\exp(z) = \exp(x)\exp(iy)$이고, 실수의 지수함수의 값 전체는 양의 실수 전체이므로 $\exp(\operatorname{Strip}(\alpha, \beta)) = \operatorname{Sect}(\alpha, \beta)$이다. 같은 항목의 (2)에 의해 $0$은 부채꼴에 들지 않는다.

**(1)** $az + b$는 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고, $w = az + b$인 것은 정확히 $z = (w - b)/a$일 때이므로 전단사이다. 둘째 문장은 (★)이다.

**(2)** $z$, $z' \in \operatorname{Strip}(\alpha, \beta)$이고 $\exp(z) = \exp(z')$이면 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 $z - z' = 2\pi k i$인 정수 $k$가 있다. $|2\pi k| = |\operatorname{Im} z - \operatorname{Im} z'| < \beta - \alpha \le 2\pi$이므로 $k = 0$이다. 곧 $\exp$는 띠 위에서 단사이고, (★)에 의해 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수를 준다.

$w = \exp(z)$, $z \in \operatorname{Strip}(\alpha, \beta)$라 하자. $\exp(-ci)\,w = \exp(z - ci)$이고
$$
|\operatorname{Im}(z - ci)| < \frac{\beta - \alpha}{2} \le \pi
$$
이므로 [[principal-logarithm|주 로그]]의 (5)에 의해 $\operatorname{Log}(\exp(-ci)\,w) = z - ci$이다. 이것이 역함수의 식이다.

$\operatorname{Sect}(-\pi, \pi) = \Omega$는 주 로그의 (5)에서 $E : S \to \Omega$가 전사라는 것이다. $\mathfrak{H}$, $\mathbb{H}_0$과 $\operatorname{Sect}(0, \pi/2)$는 이 부채꼴의 부분집합이다($\mathfrak{H}$와 $\mathbb{H}_0$은 주 로그의 (1)의 (i)). $z \in \Omega$를 $z = r\exp(i\theta)$, $0 < r$, $-\pi < \theta < \pi$로 쓰면 $\theta$는 $z$의 편각이고, 주 로그의 (4)에 의해 이런 $\theta$는 $\operatorname{Im}\operatorname{Log} z$ 하나뿐이다. 따라서 $-\pi \le \alpha$, $\beta \le \pi$이면 $z \in \operatorname{Sect}(\alpha, \beta)$인 것은 정확히 $\alpha < \theta < \beta$일 때이다. $\operatorname{Im} z = r \sin\theta$이고, [[inverse-cosine|아크코사인]]의 (1)의 (ii)에 의해 $0 < \theta < \pi$이면 $\sin\theta > 0$이며, [[cosine-and-sine|코사인과 사인]]의 (2)와 (3)에 의해 $-\pi < \theta \le 0$이면 $\sin\theta = -\sin(-\theta) \le 0$이다. 그래서 $z \in \mathfrak{H}$인 것은 정확히 $0 < \theta < \pi$일 때이다. $z \in \mathbb{H}_0$인 것은 주 로그의 (8)에 의해 정확히 $-\pi/2 < \theta < \pi/2$일 때이다. 두 조건이 함께 성립하는 것은 정확히 $0 < \theta < \pi/2$일 때이므로 마지막 등식도 성립한다.

**(3)** $\beta - \alpha \le 2\pi/m \le 2\pi$이므로 (2)에 의해 $\exp$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수 $E_1$을 준다. (1)에 의해 $mz$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Strip}(m\alpha, m\beta)$로의 쌍정칙 함수 $M$을 주고, $m\beta - m\alpha \le 2\pi$이므로 $\exp$는 $\operatorname{Strip}(m\alpha, m\beta)$에서 $\operatorname{Sect}(m\alpha, m\beta)$로의 쌍정칙 함수 $E_2$를 준다. 쌍정칙 함수의 (1)과 (2)에 의해 $E_2 \circ M \circ E_1^{-1}$는 $\operatorname{Sect}(\alpha, \beta)$에서 $\operatorname{Sect}(m\alpha, m\beta)$로의 쌍정칙 함수이다. $z = \exp(u)$, $u \in \operatorname{Strip}(\alpha, \beta)$에서 그 값은 $\exp(mu) = \exp(u)^m = z^m$이다(복소 지수함수의 덧셈 법칙의 (3)).

(i)은 $\alpha = -\pi/2$, $\beta = \pi/2$, (ii)는 $\alpha = 0$, $\beta = \pi/2$이고 $m = 2$인 경우이다. (i)의 역함수는 $E_1 \circ M^{-1} \circ E_2^{-1}$이고, 여기서 $E_2^{-1}$는 (2)의 식($c = 0$)에 의해 $\operatorname{Log}$이므로 $w \in \Omega$에서의 값은 $\exp(\tfrac{1}{2}\operatorname{Log} w)$이다.

**(4)** $q$는 [[complex-derivative-rules|복소 미분의 법칙]]의 (1)과 (4)에 의해 정칙함수이다. (i) $z$, $w \ne 0$이면
$$
q(z) - q(w) = (z - w)\left(1 - \frac{1}{zw}\right)
$$
이므로 $q(z) = q(w)$인 것은 정확히 $w = z$이거나 $zw = 1$일 때이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (4)에 의해 $1/z = |z|^{-2}\,\overline{z}$이므로 $\operatorname{Im}(1/z) = -|z|^{-2} \operatorname{Im} z$이고, 허수부의 식이 나온다.

$|z| = 1$이면 $1/z = \overline{z}$이므로 $q(z) = 2\operatorname{Re} z$이고 $|\operatorname{Re} z| \le |z| = 1$이어서 $q(z) \in J_0$이다. 거꾸로 $q(z) = \iota(t)$, $-2 \le t \le 2$라 하자. $u = t/2 + i\sqrt{1 - t^2/4}$로 두면 $|u|^2 = t^2/4 + 1 - t^2/4 = 1$이고 앞의 셈에 의해 $q(u) = 2\operatorname{Re} u = t$이다. $q(z) = q(u)$이므로 $z = u$이거나 $z = 1/u$이고, 어느 쪽이든 $|z| = 1$이다.

(ii) $E = \{z : 1 < |z|\}$로 두자($E$는 이 증명 안의 이름이다). $z$, $w \in E$이면 $|zw| > 1$이므로 $zw \ne 1$이고, (i)에 의해 $q$는 $E$ 위에서 단사이며 값은 $J_0$에 들지 않는다. $c \in \mathbb{C} - J_0$이라 하자. [[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)에 의해 $b^2 = c^2/4 - 1$인 복소수 $b$가 있다. $z = c/2 + b$로 두면 $z^2 - cz + 1 = (z - c/2)^2 - c^2/4 + 1 = 0$이다. 따라서 $z \ne 0$이고, $z$로 나누면 $q(z) = c$이다. $c \notin J_0$이므로 (i)에 의해 $|z| \ne 1$이고, $z$와 $1/z$ 가운데 정확히 하나가 $E$에 들며 $q(1/z) = q(z) = c$이다. 그러므로 $q(E) = \mathbb{C} - J_0$이고, (★)에 의해 $q$는 $E$에서 $\mathbb{C} - J_0$으로의 쌍정칙 함수를 준다. $\mathbb{D} - \{0\}$에서는 $|zw| < 1$이므로 역시 단사이고, $z$와 $1/z$ 가운데 다른 하나가 $\mathbb{D} - \{0\}$에 들므로 상이 같다.

(iii) $J_0$의 원소는 허수부가 $0$이므로 $\mathfrak{H} \subseteq \mathbb{C} - J_0$이다. $z \in E$이면 $1 - |z|^{-2} > 0$이므로 (i)에 의해 $q(z) \in \mathfrak{H}$인 것은 정확히 $z \in \mathfrak{H}$일 때이다. (ii)에 의해 $q$는 $\{z \in \mathfrak{H} : 1 < |z|\}$ 위에서 단사이고 그 상은 $\mathfrak{H}$이다. (★)를 쓴다.

**(5)** $z \in \mathbb{D}$이면 $z \ne 1$이므로 $1 - z \ne 0$이고, $\mathsf{k}$와 $\mu(z) = (1 + z)/(1 - z)$는 복소 미분의 법칙의 (3)의 (iv)에 의해 정칙함수이다($\mu$는 이 증명 안의 이름이다).

(i) $w$가 복소수일 때 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해 $|w + 1|^2 - |w - 1|^2 = 4\operatorname{Re} w$이다. $z \in \mathbb{D}$이면
$$
\mu(z) = \frac{(1 + z)\overline{(1 - z)}}{|1 - z|^2}
$$
이고 $(1 + z)(1 - \overline{z}) = 1 - |z|^2 + (z - \overline{z})$의 실수부는 $1 - |z|^2$이므로 $\operatorname{Re} \mu(z) = (1 - |z|^2)/|1 - z|^2 > 0$이다. 곧 $\mu(z) \in \mathbb{H}_0$이다. $w \in \mathbb{H}_0$이면 $|w - 1| < |w + 1|$이므로 $w + 1 \ne 0$이고 $\nu(w) = (w - 1)/(w + 1)$은 $\mathbb{D}$에 든다. $z \ne 1$, $w \ne -1$이면 $w = (1 + z)/(1 - z)$인 것은 정확히 $w - wz = 1 + z$, 곧 $z(w + 1) = w - 1$일 때이다. 그러므로 $\nu$는 $\mu : \mathbb{D} \to \mathbb{H}_0$의 역함수이고 $\mu$는 전단사인 정칙함수이다.

(ii) $(1 + z)^2 - (1 - z)^2 = 4z$이므로 $\mu(z)^2 - 1 = 4z/(1 - z)^2 = 4\mathsf{k}(z)$이다. 몫의 법칙에 의해 $\mu'(z) = 2/(1 - z)^2$이고, 연쇄법칙에 의해
$$
\mathsf{k}'(z) = \tfrac{1}{2}\mu(z)\mu'(z) = \frac{1 + z}{(1 - z)^3}
$$
이다.

(iii) (i), (3)의 (i), (1)에 의해 $\mathsf{k}$는 쌍정칙 함수 $\mathbb{D} \to \mathbb{H}_0$, $\mathbb{H}_0 \to \Omega$와, $\Omega$에서 $\{w/4 - 1/4 : w \in \Omega\}$로의 쌍정칙 함수의 합성이다. $s = w/4 - 1/4$인 것은 $w = 4s + 1$인 것과 같고, $4s + 1 \notin \Omega$인 것은 정확히 $s = \iota(t)$이고 $4t + 1 \le 0$인 실수 $t$가 있을 때이다. 따라서 상은 진술의 집합이다.
:::

## 예시와 반례

:::example[반평면을 띠로 펴기]
(2)에서 $\alpha = 0$, $\beta = \pi$이면 $\exp$는 띠 $\operatorname{Strip}(0, \pi)$에서 $\mathfrak{H}$로의 쌍정칙 함수를 줍니다. $\mathfrak{H} \subseteq \Omega$이므로 역함수는 $\operatorname{Log}$를 $\mathfrak{H}$로 제한한 것과 같습니다. 식으로도 맞습니다. $c = \pi/2$이면 $\exp(-ci) = -i$이고, $w = i$에서 역함수의 값은 $\pi i/2 + \operatorname{Log} 1 = \pi i/2 = \operatorname{Log} i$입니다.
:::

:::example[z + 1/z 이 옮기는 원]
$1 < R$이고 $z = R\exp(i\theta)$이면
$$
\begin{aligned}
q(z) &= (R + R^{-1})\cos\theta \\
&\quad + i(R - R^{-1})\sin\theta
\end{aligned}
$$
입니다. 반지름이 $R$인 원은 두 반지름이 $R + R^{-1}$과 $R - R^{-1}$인 타원으로 갑니다. $R$을 $1$에 가깝게 하면 타원이 $-2$와 $2$를 잇는 선분에 가까워집니다. $R = 2$이면 두 반지름은 $5/2$와 $3/2$입니다.
:::

:::counterexample[폭이 2π 보다 넓은 띠]
$2\pi < \beta - \alpha$이면 $\operatorname{Strip}(\alpha, \beta)$에는 $z$와 $z + 2\pi i$가 함께 드는 점 $z$가 있으므로 $\exp$는 단사가 아닙니다. 상은 $\mathbb{C} - \{0\}$ 전체입니다. (2)의 조건 $\beta - \alpha \le 2\pi$를 느슨하게 할 수 없습니다. $\beta - \alpha = 2\pi$는 됩니다. 띠가 양 끝 직선을 품지 않기 때문입니다.
:::

:::counterexample[단위 원판 전체 위의 제곱]
$z^2$은 $\mathbb{D}$에서 $\mathbb{D}$로 가는 전사인 정칙함수이지만 $z$와 $-z$에서 값이 같으므로 쌍정칙 함수를 주지 않습니다. $0$을 빼도 마찬가지입니다. $\operatorname{Im} z > 0$인 $\mathbb{D}$의 점으로 좁히면 (3)에 의해 단사가 되지만, 상은 $\mathbb{D}$에서 $0$ 이상인 실수를 옮긴 점을 뺀 집합입니다.
:::

## 확인 질문

:::check[띠를 단위 원판으로 옮기려면?]
$\operatorname{Strip}(-\pi/2, \pi/2)$에서 $\exp$를 쓰면 (2)에 의해 $\mathbb{H}_0$이 되고, (5)의 (i)의 역함수를 이어 쓰면 $\mathbb{D}$가 됩니다. 곧 $(\exp(z) - 1)/(\exp(z) + 1)$이 쌍정칙 함수를 줍니다. $0$은 $0$으로 갑니다. 다른 띠 $\operatorname{Strip}(\alpha, \beta)$는 먼저 (1)의 일차함수로 이 띠에 맞춥니다.
:::

:::check[제1사분면은 세제곱으로 어디로 가는가?]
$\operatorname{Sect}(0, \pi/2)$에서 $m = 3$이면 $m(\beta - \alpha) = 3\pi/2 \le 2\pi$이므로 (3)에 의해 $\operatorname{Sect}(0, 3\pi/2)$로의 쌍정칙 함수를 줍니다. $m = 4$도 됩니다. 이때 상은 $\operatorname{Sect}(0, 2\pi)$이고, $\mathbb{C}$에서 $0$과 양의 실수를 옮긴 점을 뺀 집합입니다. $m = 5$이면 조건이 깨집니다. $\exp(i\pi/20)$과 $\exp(9i\pi/20)$은 모두 제1사분면의 점이고 편각의 차가 $2\pi/5$이므로 다섯제곱이 같습니다.
:::
